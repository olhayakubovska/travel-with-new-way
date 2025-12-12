// import { Header } from '@/components/Header'
// import { HeroSection } from '@/components/HeroSection'
// import { SearchBar } from '@/components/SearchBar'
// import { FeaturedTours } from '@/components/FeaturedTours'
// import { ConsultationSection } from '@/components/ConsultationSection'
// import { VideoSection } from '@/components/VideoSection'
// import { TestimonialsSection } from '@/components/TestimonialsSection'
// import { Footer } from '@/components/Footer'

import { ConsultationSection } from "../components/ui/ConsultationSection/ConsultationSection";
import { FeaturedTours } from "../components/ui/FeaturedTours/FeaturedTours";
import { Footer } from "../components/ui/Footer/Footer";
import { HeroSection } from "../components/ui/HeroSection/HeroSection";
import { SearchBar } from "../components/ui/SearchBar/SearchBar";
import { TestimonialsSection } from "../components/ui/TestimonialsSection/TestimonialsSection";
import { VideoSection } from "../components/ui/VideoSection/VideoSection";
import { Header } from "../widgets/Header/Header";

export default function HomePage() {
  return (
    <div>
      <Header />
      <HeroSection />
      <SearchBar />
      <FeaturedTours/>
      <ConsultationSection />
      <VideoSection />
      <TestimonialsSection />
      <Footer/>  

    </div>
  );
}
