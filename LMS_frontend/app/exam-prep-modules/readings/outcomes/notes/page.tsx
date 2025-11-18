// app/exam-prep-modules/readings/outcomes/notes/page.tsx
'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { Suspense } from 'react';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';

function NotesContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  // Extract query parameters
  const topic = searchParams.get('topic') || 'Topic';
  const subheading = searchParams.get('subheading') || 'Subheading';
  const progress = searchParams.get('progress') || '0';

  return (
    <>
      <Header />
      
      <section className='min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 pb-16'>
        
        {/* Back Button */}
        <div className="px-8 pt-8">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors group"
          >
            <svg 
              className="w-8 h-8 transform group-hover:-translate-x-1 transition-transform" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={3} 
                d="M15 19l-7-7 7-7" 
              />
            </svg>
            <span className="text-lg font-semibold">Back</span>
          </button>
        </div>

        {/* Content Container */}
        <div className='flex flex-col items-center px-4 mt-8'>

          {/* PDF Viewer Container (placeholder) */}
          <div className="w-full max-w-6xl mb-8">
            <div className="bg-[#FBF4E3] rounded-3xl shadow-2xl p-8 min-h-[800px] flex items-center justify-center">
              <div className="text-center space-y-4">
                <svg 
                  className="w-24 h-24 mx-auto text-gray-400" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" 
                  />
                </svg>
                <p className="text-2xl font-semibold text-gray-600">PDF Content Area</p>
                <p className="text-lg text-gray-500">Notes for {subheading}</p>
              </div>
            </div>
          </div>

          {/* Take a Quiz Button */}
          <button className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-white font-bold text-2xl py-4 px-16 rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all uppercase tracking-wide">
            TAKE A QUIZ
          </button>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default function NotesPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl font-semibold text-gray-600">Loading...</div>
      </div>
    }>
      <NotesContent />
    </Suspense>
  );
}