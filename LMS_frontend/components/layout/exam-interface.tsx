"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Logo } from '@/components/icons/logo';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SuspendTestDialog } from '@/components/ui/suspend-test-dialog';

export function ExamInterface() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isSuspendDialogOpen, setIsSuspendDialogOpen] = useState(false);
  const totalQuestions = 11;

  const handleQuestionSelect = (questionNum: number) => {
    setCurrentQuestion(questionNum);
    setSelectedAnswer(null);
  };

  const handleAnswerSelect = (answer: string) => {
    setSelectedAnswer(answer);
  };

  const handleNext = () => {
    if (currentQuestion < totalQuestions) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    }
  };

  const handleBack = () => {
    if (currentQuestion > 1) {
      setCurrentQuestion(currentQuestion - 1);
      setSelectedAnswer(null);
    }
  };

  const getQuestionButtonClass = (num: number) => {
    if (num === currentQuestion) {
      return 'bg-[#6954CF] text-white';
    } else if (num === 1) {
      return 'bg-gray-600 text-white';
    } else {
      return 'bg-[#7B8FE8] text-white';
    }
  };

  const handleSuspendTest = () => {
    setIsSuspendDialogOpen(true);
  };

  const handleConfirmSuspend = () => {
    setIsSuspendDialogOpen(false);
    router.push('/mock-exams-overview/paper');
  };

  const handleFinishTest = () => {
    router.push('/mock-exam-result');
  };

  return (
    <>
      <SuspendTestDialog 
        open={isSuspendDialogOpen} 
        onOpenChange={setIsSuspendDialogOpen}
        onConfirm={handleConfirmSuspend}
      />
      <div className="min-h-screen bg-[#F5E6D3]">
        {/* Header */}
        <header className="bg-white shadow-sm px-6 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center gap-3">
              <Logo width={40} height={40} />
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-normal text-[#000C66]">BLUE</span>
                <span className="text-2xl font-normal text-[#7B8FE8]">NELUMBO</span>
              </div>
            </Link>
            <div className="flex gap-3">
              <button 
                onClick={handleSuspendTest}
                className="bg-[#EFB966] hover:bg-[#e5a952] text-white font-medium px-6 py-2 rounded-lg transition-colors"
              >
                SUSPEND TEST
              </button>
              <button 
                onClick={handleFinishTest}
                className="bg-[#EFB966] hover:bg-[#e5a952] text-white font-medium px-6 py-2 rounded-lg transition-colors"
              >
                FINISH TEST
              </button>
            </div>
          </div>
        </header>

      <div className="flex h-[calc(100vh-80px)]">
        {/* Left Sidebar - Question Navigation */}
        <aside className="w-64 bg-white p-6 border-r border-gray-200">
          <h2 className="text-xl font-bold text-[#050A30] mb-6">Question {currentQuestion}</h2>
          <div className="space-y-2">
            {Array.from({ length: totalQuestions }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                onClick={() => handleQuestionSelect(num)}
                className={`w-full py-3 px-4 rounded-lg font-semibold transition-colors ${getQuestionButtonClass(num)}`}
              >
                {num}
              </button>
            ))}
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-8 overflow-y-auto">
          <div className="max-w-4xl mx-auto">
            {/* Question Panel */}
            <div className="bg-white border-2 border-black rounded-lg p-8 mb-6">
              {/* Question Text */}
              <div className="bg-gray-100 rounded-lg p-6 mb-8">
                <p className="text-[#050A30] text-lg leading-relaxed">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis?
                </p>
              </div>

              {/* Answer Options */}
              <div className="space-y-4 mb-8">
                {['A', 'B', 'C', 'D'].map((option) => (
                  <label
                    key={option}
                    className="flex items-center p-4 border-2 border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                  >
                    <input
                      type="radio"
                      name="answer"
                      value={option}
                      checked={selectedAnswer === option}
                      onChange={() => handleAnswerSelect(option)}
                      className="w-5 h-5 mr-4 text-[#EFB966] focus:ring-2 focus:ring-[#EFB966]"
                    />
                    <span className="text-[#050A30] text-base">
                      {option}. lorem ipsum dolor sit amet consectur
                    </span>
                  </label>
                ))}
              </div>

              {/* Submit Button */}
              <div className="flex justify-center">
                <button className="bg-[#EFB966] hover:bg-[#e5a952] text-white font-bold px-12 py-3 rounded-lg transition-colors">
                  SUBMIT
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Bottom Navigation Bar */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Status Indicators */}
          <div className="flex gap-3">
            <div className="w-4 h-4 rounded-full bg-red-500"></div>
            <div className="w-4 h-4 rounded-full bg-green-500"></div>
            <div className="w-4 h-4 rounded-full border-2 border-gray-400"></div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleBack}
              disabled={currentQuestion === 1}
              className="bg-[#EFB966] hover:bg-[#e5a952] disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium px-6 py-2 rounded-lg transition-colors flex items-center gap-2"
            >
              <ChevronLeft className="w-5 h-5" />
              BACK
            </button>
            <button
              onClick={handleNext}
              disabled={currentQuestion === totalQuestions}
              className="bg-[#EFB966] hover:bg-[#e5a952] disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium px-6 py-2 rounded-lg transition-colors flex items-center gap-2"
            >
              NEXT
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
    </>
  );
}

