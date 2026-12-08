import HeroSlider from "@/components/home/HeroSlider";
import BicycleScrollExperience from "../components/scrollytelling/BicycleScrollExperience";
import AboutSection from "@/components/home/Aboutsection";
import Collections from "@/components/home/Collections";
import HeroMarqueeSlider from "@/components/home/Heromarqueeslider";
import HomeRideShowcase from "@/components/home/HomeRideShowcase";
import BrandSlider from "@/components/home/BrandSlider";
import YouTubeShowcase from "@/components/home/YouTubeShowcase";
import Testimonials from "@/components/home/Testimonials";


export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* <HeroSlider /> */}
      <BicycleScrollExperience />
      <AboutSection />
      <HomeRideShowcase />
       <Collections />
      <HeroMarqueeSlider />
     
      <BrandSlider />
      <YouTubeShowcase />
      <Testimonials />
    </main>
  );
}
