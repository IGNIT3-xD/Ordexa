import { Hero } from '@/components/home/Hero';
import { TrustedBy } from '@/components/home/TrustedBy';

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Hero />
      <TrustedBy />
    </main>
  );
}