import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { GigHistorySection } from './components/GigHistorySection';
import { MixesSection } from './components/MixesSection';
import { PressKitSection } from './components/PressKitSection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header />
      <main id="top" className="flex-1">
        <HeroSection />
        <AboutSection />
        <GigHistorySection />
        <MixesSection />
        <PressKitSection />
        <BookingSection />
      </main>
      <Footer />
    </div>
  );
}
