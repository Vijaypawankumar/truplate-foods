import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import NutritionPromise from '@/components/NutritionPromise';
import WellnessMeals from '@/components/WellnessMeals';
import HowItWorks from '@/components/HowItWorks';
import Corporate from '@/components/Corporate';
import Partners from '@/components/Partners';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import CTABanner from '@/components/CTABanner';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <NutritionPromise />
      <WellnessMeals />
      <HowItWorks />
      <Corporate />
      <Partners />
      <Testimonials />
      <FAQ />
      <CTABanner />
      <Contact />
      <Footer />
    </main>
  );
}
