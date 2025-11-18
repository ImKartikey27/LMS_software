"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import { Logo } from '@/components/icons/logo';
import { ConfirmationDialog } from '@/components/ui/confirmation-dialog';

export function MockExamPaper() {
  const router = useRouter();
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleTakeExam = () => {
    setIsDialogOpen(true);
  };

  const handleStartExam = () => {
    setIsDialogOpen(false);
    router.push('/mock-exam');
  };

  return (
    <>
      {/* Header elements */}
      <div className="fixed top-0 left-0 right-0 z-40 flex justify-between items-center px-6 py-4 bg-white">
        <Link href="/mock-exams-overview" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <ChevronLeft className="h-6 w-6 text-[#000C66]" strokeWidth={3} />
        </Link>
        <div className="p-2">
          <Logo width={40} height={40} />
        </div>
      </div>

      <ConfirmationDialog 
        open={isDialogOpen} 
        onOpenChange={setIsDialogOpen}
        onStartExam={handleStartExam}
      />
      <div className="px-8 py-12 bg-white min-h-screen pt-20">
        {/* Title */}
        <h1 className="text-4xl font-bold text-center text-[#050A30] mb-12">
          MOCK EXAM (PAPER 1)
        </h1>

        {/* Information Boxes */}
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 mb-12">
          {/* Guidelines Box */}
          <div className="bg-[#F5E6D3] rounded-2xl p-6">
            <h2 className="text-2xl font-bold text-[#050A30] mb-4">GUIDELINES</h2>
            <ul className="space-y-3 text-[#050A30]">
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Recreate real exam conditions as closely as possible.</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Stick strictly to the allotted time limit.</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Use official or past exam papers for practice.</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Prepare all necessary materials before starting.</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Avoid using notes, books, or any external help.</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Mark your answers honestly using the official scheme.</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Review mistakes and focus on improving weak areas.</span>
              </li>
            </ul>
          </div>

          {/* Other Details Box */}
          <div className="bg-[#E7F5FF] rounded-2xl p-6">
            <h2 className="text-2xl font-bold text-[#050A30] mb-4">OTHER DETAILS</h2>
            <ul className="space-y-3 text-[#050A30]">
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>timings, warnings, etc</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Take Exam Button */}
        <div className="flex justify-center">
          <button 
            onClick={handleTakeExam}
            className="bg-[#EFB966] hover:bg-[#e5a952] text-white font-bold text-xl px-12 py-4 rounded-2xl transition-colors"
          >
            TAKE EXAM
          </button>
        </div>
      </div>
    </>
  );
}

