// app/exam-prep-modules/readings/outcomes/page.tsx
'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { WavyDivider } from '@/components/layout/wavy-divider';
import TopicAccordion from '@/components/layout/topic-accordion';

function OutcomesContent() {
  const searchParams = useSearchParams();
  
  // Extract query parameters
  const readingName = searchParams.get('reading') || 'Reading';
  const numbersString = searchParams.get('numbers') || '';
  const progress = parseInt(searchParams.get('progress') || '0');
  
  // Parse reading numbers
  const readingNumbers = numbersString.split(',').map(num => parseInt(num)).filter(Boolean);

  // Sample topics data - you can replace this with real data
  const topics = [
    {
      topicName: "Introduction to Capital Markets",
      topicProgress: 30,
      overallProgress: 0,
      subheadings: [
        { name: "Types of Financial Markets", status: 'red' as const, progress: 100 },
        { name: "Market Participants", status: null, progress: 100 },
        { name: "Capital Market Instruments", status: null, progress: 0 },
        { name: "Primary vs Secondary Markets", status: 'green' as const, progress: 100 },
        { name: "Market Efficiency", status: null, progress: 0 }
      ]
    },
    {
      topicName: "Fixed Income Fundamentals",
      topicProgress: 75,
      overallProgress: 100,
      subheadings: [
        { name: "Bond Pricing Basics", status: 'green' as const, progress: 100 },
        { name: "Yield Measures", status: 'green' as const, progress: 100 },
        { name: "Duration and Convexity", status: null, progress: 100 }
      ]
    },
    {
      topicName: "Risk and Return",
      topicProgress: 50,
      overallProgress: 60,
      subheadings: [
        { name: "Expected Return", status: 'red' as const, progress: 100 },
        { name: "Standard Deviation", status: null, progress: 100 },
        { name: "Portfolio Risk", status: 'green' as const, progress: 100 },
        { name: "Diversification Benefits", status: null, progress: 50 }
      ]
    }
  ];

  return (
    <>
      <Header />
      <div className="h-7 bg-[linear-gradient(90deg,#E7F5FF_2.4%,#80DBFF_50.48%,#E7F5FF_100%)] text-center"></div>
      
      <section className='flex flex-col items-center py-16 px-4 min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50'>
        

        {/* Topics Title */}
        <h2 className='font-bold text-5xl text-[#050A30] mb-8'>Learning Outcomes</h2>
        
        {/* Topics Accordions */}
        <div className='bg-[#FBF4E3] w-full max-w-6xl p-10 rounded-3xl shadow-xl'>
          <div className="space-y-6">
            {topics.map((topic, index) => (
              <TopicAccordion
                key={index}
                topicName={topic.topicName}
                topicProgress={topic.topicProgress}
                overallProgress={topic.overallProgress}
                subheadings={topic.subheadings}
              />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default function OutcomesPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl font-semibold text-gray-600">Loading...</div>
      </div>
    }>
      <OutcomesContent />
    </Suspense>
  );
}