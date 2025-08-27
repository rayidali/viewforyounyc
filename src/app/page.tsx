import Header from '@/components/header';
import HeroSection from '@/components/hero-section';
import HowItWorksSection from '@/components/how-it-works-section';
import PricingSection from '@/components/pricing-section';
import SamplesSection from '@/components/samples-section';
import ReviewsSection from '@/components/reviews-section';
import BookingSection from '@/components/booking-section';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <HowItWorksSection />
        <PricingSection />
        <SamplesSection />
        <ReviewsSection />
        <BookingSection />
      </main>
      <Footer />
    </div>
  );
}
