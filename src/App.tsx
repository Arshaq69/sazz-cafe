import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { MenuSection } from './components/MenuSection';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationHoursSection } from './components/LocationHoursSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FFFAF7] text-[#2B1A12]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <MenuSection />
        <GallerySection />
        <ReviewsSection />
        <LocationHoursSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
