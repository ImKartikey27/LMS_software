import { Header } from '@/components/layout/header';
import { ExamPrepHero } from '@/components/layout/exam-prep-hero';
import { MockExamsDashboard } from '@/components/layout/mock-exams-dashboard';
import { FAQPreview } from '@/components/layout/faq-preview';
import { Footer } from '@/components/layout/footer';
import { WavyDivider } from '@/components/layout/wavy-divider';

export default function MockExamsOverviewPage() {
  return (
    <>
      <Header />
      <div className="h-7 bg-[linear-gradient(90deg,#E7F5FF_2.4%,#80DBFF_50.48%,#E7F5FF_100%)] text-center"></div>
      <ExamPrepHero />
      <WavyDivider bottomColor="#99C4EF" peekAmount={30} />
      
      <MockExamsDashboard />

      <FAQPreview />
      <Footer />
    </>
  );
}

