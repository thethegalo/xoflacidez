import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/landing/HeroSection';
import { BeforeAfterSection } from '@/components/landing/BeforeAfterSection';
import { BenefitsSection } from '@/components/landing/BenefitsSection';
import { ProgramContentSection } from '@/components/landing/ProgramContentSection';
import { PersonalizedRoutineSection } from '@/components/landing/PersonalizedRoutineSection';
import { TestimonialsSection } from '@/components/landing/TestimonialsSection';
import { ChecklistSection } from '@/components/landing/ChecklistSection';
import { FaqSection } from '@/components/landing/FaqSection';
import { FinalCtaSection } from '@/components/landing/FinalCtaSection';
import { WhatsAppButton } from '@/components/landing/WhatsAppButton';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <BeforeAfterSection />
        <BenefitsSection />
        <ProgramContentSection />
        <PersonalizedRoutineSection />
        <TestimonialsSection />
        <ChecklistSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
