// app/exam-prep-modules/readings/page.tsx
'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { Header } from '@/components/layout/header';
import { ExamPrepHero } from '@/components/layout/exam-prep-hero';
import { FAQPreview } from '@/components/layout/faq-preview';
import { Footer } from '@/components/layout/footer';
import { WavyDivider } from '@/components/layout/wavy-divider';
import ReadingModuleHeader from '@/components/layout/reading-module-header';
import ReadingCard from '@/components/layout/reading-card';

function ReadingsContent() {
  const searchParams = useSearchParams();
  
  // Extract query parameters
  const title = searchParams.get('title') || 'Module';
  const modulesString = searchParams.get('modules') || '';
  const progress = parseInt(searchParams.get('progress') || '0');
  
  // Parse module numbers
  const moduleNumbers = modulesString.split(',').map(num => parseInt(num)).filter(Boolean);

  return (
    <>
      <Header />
      <div className="h-7 bg-[linear-gradient(90deg,#E7F5FF_2.4%,#80DBFF_50.48%,#E7F5FF_100%)] text-center"></div>
      <ExamPrepHero />
      <WavyDivider bottomColor="#99C4EF" peekAmount={30} />
      
      <section className='flex flex-col items-center mt-25'>
        <h2 className='font-bold text-[60px] text-[#050A30]'>WHY BlueNelumbo?</h2>
        <div className='bg-[#FBF4E3] w-[1100px] p-10 flex flex-wrap justify-between gap-y-8'>
          <ReadingModuleHeader />

          {/* Reading Cards */}
          <ReadingCard
            readingName="Introduction to Fixed Income"
            readingNumbers={[1, 2, 3]}
            progressValue={75}
            imageSrc="/readings-img1.png"
          />

          <ReadingCard
            readingName="Fixed Income Markets"
            readingNumbers={[4, 5, 6]}
            progressValue={60}
            imageSrc="/readings-img2.png"
          />

          <ReadingCard
            readingName="Introduction to Asset-Backed Securities"
            readingNumbers={[7, 8]}
            progressValue={45}
            imageSrc="/readings-img2.png"
          />

          <ReadingCard
            readingName="Understanding Fixed Income Risk and Return"
            readingNumbers={[9, 10, 11]}
            progressValue={30}
            imageSrc="/readings-img2.png"
          />

          <ReadingCard
            readingName="Fundamentals of Credit Analysis"
            readingNumbers={[12, 13]}
            progressValue={85}
            imageSrc="/readings-img2.png"
          />

          <ReadingCard
            readingName="The Term Structure and Interest Rate Dynamics"
            readingNumbers={[14, 15, 16]}
            progressValue={20}
            imageSrc="/readings-img2.png"
          />
        </div>
      </section>

      <FAQPreview />
      <Footer />
    </>
  );
}

export default function ReadingsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl font-semibold text-gray-600">Loading...</div>
      </div>
    }>
      <ReadingsContent />
    </Suspense>
  );
}