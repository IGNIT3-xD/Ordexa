import { Features } from '@/components/home/Features';
import { Hero } from '@/components/home/Hero';
import { HowItWorks } from '@/components/home/HowItWorks';
import { Testimonials } from '@/components/home/Testimonials';
import { TrustedBy } from '@/components/home/TrustedBy';

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Hero />
      <TrustedBy />
      <HowItWorks />
      <Features />
      <Testimonials />
    </main>
  );
}