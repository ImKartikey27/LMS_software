"use client";

import Link from 'next/link';

interface MockExam {
  id: string;
  paper: number;
  status: 'completed' | 'not-started' | 'pending';
  score?: string;
  completionTime?: string;
  flaggedQuestions?: {
    red: number;
    yellow: number;
    green: number;
  };
}

const mockExams: MockExam[] = [
  { id: 'Mock Exam 1', paper: 1, status: 'completed', score: '70%', completionTime: '72:51 minutes', flaggedQuestions: { red: 7, yellow: 6, green: 3 } },
  { id: 'Mock Exam 1', paper: 2, status: 'not-started' },
  { id: 'Mock Exam 2', paper: 1, status: 'pending', flaggedQuestions: { red: 0, yellow: 0, green: 0 } },
  { id: 'Mock Exam 2', paper: 2, status: 'not-started' },
  { id: 'Mock Exam 3', paper: 1, status: 'not-started' },
  { id: 'Mock Exam 3', paper: 2, status: 'completed', score: '70%', completionTime: '72:51 minutes', flaggedQuestions: { red: 0, yellow: 0, green: 0 } },
  { id: 'Mock Exam 4', paper: 1, status: 'pending', flaggedQuestions: { red: 0, yellow: 0, green: 0 } },
  { id: 'Mock Exam 4', paper: 2, status: 'not-started' },
  { id: 'Mock Exam 5', paper: 1, status: 'completed', score: '70%', completionTime: '72:51 minutes', flaggedQuestions: { red: 0, yellow: 0, green: 0 } },
  { id: 'Mock Exam 5', paper: 2, status: 'pending', flaggedQuestions: { red: 0, yellow: 0, green: 0 } },
  { id: 'Mock Exam 6', paper: 1, status: 'completed', score: '70%', completionTime: '72:51 minutes', flaggedQuestions: { red: 0, yellow: 0, green: 0 } },
  { id: 'Mock Exam 6', paper: 2, status: 'pending', flaggedQuestions: { red: 0, yellow: 0, green: 0 } },
];

export function MockExamsDashboard() {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <span className="px-3 py-1 rounded-full bg-green-500 text-white text-sm font-medium">Completed</span>;
      case 'not-started':
        return <span className="px-3 py-1 rounded-full bg-red-500 text-white text-sm font-medium">Not Started</span>;
      case 'pending':
        return <span className="px-3 py-1 rounded-full bg-yellow-500 text-white text-sm font-medium">Pending</span>;
      default:
        return null;
    }
  };

  return (
    <div className="px-8 py-8 bg-[#EDF7FF] min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mt-10">
        <h1 className="text-4xl font-bold text-white bg-[#6954CF] px-6 py-3 rounded-lg w-full">
          MOCK EXAMS
        </h1>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#99C4EF]">
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#050A30]">ID</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#050A30]">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#050A30]">Score</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#050A30]">Completion Time</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#050A30]">Flagged Questions</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-[#050A30]">Start</th>
              </tr>
            </thead>
            <tbody>
              {mockExams.map((exam, index) => (
                <tr
                  key={`${exam.id}-${exam.paper}`}
                  className={index % 2 === 0 ? 'bg-white' : 'bg-[#E7F5FF]'}
                >
                  <td className="px-6 py-4 text-sm text-[#050A30]">
                    {exam.id} Paper {exam.paper}
                  </td>
                  <td className="px-6 py-4">
                    {getStatusBadge(exam.status)}
                  </td>
                  <td className="px-6 py-4 text-sm text-[#050A30]">
                    {exam.score || '-'}
                  </td>
                  <td className="px-6 py-4 text-sm text-[#050A30]">
                    {exam.completionTime || '-'}
                  </td>
                  <td className="px-6 py-4">
                    {exam.flaggedQuestions ? (
                      <div className="flex gap-2">
                        <div className="w-6 h-6 rounded-full bg-red-500 flex items-center justify-center text-white text-xs font-bold">
                          {exam.flaggedQuestions.red > 0 ? exam.flaggedQuestions.red : ''}
                        </div>
                        <div className="w-6 h-6 rounded-full bg-yellow-500 flex items-center justify-center text-white text-xs font-bold">
                          {exam.flaggedQuestions.yellow > 0 ? exam.flaggedQuestions.yellow : ''}
                        </div>
                        <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-white text-xs font-bold">
                          {exam.flaggedQuestions.green > 0 ? exam.flaggedQuestions.green : ''}
                        </div>
                      </div>
                    ) : (
                      <span className="text-[#050A30]">-</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <Link
                      href="/mock-exams-overview/paper"
                      className="inline-block bg-[#EFB966] hover:bg-[#e5a952] text-[#050A30] font-medium px-4 py-2 rounded-lg transition-colors"
                    >
                      Start
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

