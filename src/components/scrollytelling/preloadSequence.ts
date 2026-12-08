const FRAME_BASE_PATH = "/sequences/bicycle/ezgif-frame-";
const FRAME_EXTENSION = ".jpg";

const INITIAL_FRAME_COUNT = 40;
const INITIAL_CONCURRENT_LOADS = 8;
const BACKGROUND_CONCURRENT_LOADS = 12;
const MAX_RETRIES = 1;

export interface FrameSequence {
  frames: (HTMLImageElement | undefined)[];
  /**
   * Resolves when the remaining frames finish loading in the background.
   * The main experience can start as soon as the opening frames are ready.
   */
  done: Promise<void>;
}

type ProgressCallback = (loaded: number, total: number) => void;

export async function preloadBicycleFrames(
  totalFrames: number,
  onProgress: ProgressCallback,
): Promise<FrameSequence> {
  if (!Number.isInteger(totalFrames) || totalFrames <= 0) {
    throw new Error("Invalid bicycle frame count.");
  }

  const frames: (HTMLImageElement | undefined)[] = new Array(totalFrames);
  let loaded = 0;
  let failed = 0;

  const loadRange = async (
    start: number,
    end: number,
    concurrency: number,
  ): Promise<void> => {
    let cursor = start;

    const loadOne = async (index: number): Promise<void> => {
      const padded = String(index + 1).padStart(3, "0");

      for (let attempt = 0; attempt <= MAX_RETRIES; attempt += 1) {
        try {
          const image = new Image();
          image.decoding = "async";
          image.loading = "eager";

          // Prioritize the opening frames; background frames use auto priority.
          image.fetchPriority =
            index < INITIAL_FRAME_COUNT ? "high" : "auto";

          await new Promise<void>((resolve, reject) => {
            image.onload = () => resolve();
            image.onerror = () =>
              reject(new Error(`Could not load frame ${padded}.`));
            image.src = `${FRAME_BASE_PATH}${padded}${FRAME_EXTENSION}`;
          });

          try {
            await image.decode();
          } catch {
            if (!image.naturalWidth) {
              throw new Error(`Could not decode frame ${padded}.`);
            }
          }

          if (!image.naturalWidth || !image.naturalHeight) {
            throw new Error(`Frame ${padded} has no usable image data.`);
          }

          frames[index] = image;
          loaded += 1;
          onProgress(loaded, totalFrames);
          return;
        } catch (error) {
          if (attempt === MAX_RETRIES) {
            failed += 1;
            loaded += 1;
            onProgress(loaded, totalFrames);
            console.error(
              `Flying Wheel: frame ${padded} failed after retries.`,
              error,
            );
          }
        }
      }
    };

    const worker = async (): Promise<void> => {
      while (true) {
        const index = cursor++;
        if (index >= end) return;
        await loadOne(index);
      }
    };

    await Promise.all(
      Array.from(
        { length: Math.min(concurrency, end - start) },
        () => worker(),
      ),
    );
  };

  // Phase 1: load the opening frames first so the user can enter the page fast.
  const initialEnd = Math.min(INITIAL_FRAME_COUNT, totalFrames);
  await loadRange(0, initialEnd, INITIAL_CONCURRENT_LOADS);

  const initialFailures = frames
    .slice(0, initialEnd)
    .filter((frame) => !frame).length;

  if (initialFailures > initialEnd / 2) {
    throw new Error(
      `Only ${initialEnd - initialFailures} of the first ${initialEnd} frames loaded. Check public/sequences/bicycle.`,
    );
  }

  // Phase 2: resolve the page immediately, while the remaining frames load.
  // The same frames array is filled in place; BicycleCanvas can use new frames
  // as soon as each image finishes decoding.
  const done =
    initialEnd < totalFrames
      ? loadRange(
          initialEnd,
          totalFrames,
          BACKGROUND_CONCURRENT_LOADS,
        ).then(() => {
          if (failed > 0) {
            console.warn(
              `Flying Wheel: ${failed} frame(s) failed to load. Check the browser console and public/sequences/bicycle.`,
            );
          }
        })
      : Promise.resolve();

  return { frames, done };
}
