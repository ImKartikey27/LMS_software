export function TestResultsDashboard() {
  const topics = [
    { name: 'Corporate issuers', total: 18, correct: 12, incorrect: 9, omitted: 2 },
    { name: 'Equity', total: 18, correct: 12, incorrect: 9, omitted: 2 },
    { name: 'Fixed income', total: 18, correct: 12, incorrect: 9, omitted: 2 },
    { name: 'Derivatives', total: 18, correct: 12, incorrect: 9, omitted: 2 },
  ];

  const calculateProgress = (correct: number, total: number) => {
    return (correct / total) * 100;
  };

  return (
    <div className="px-8 py-8 bg-[#EDF7FF] min-h-screen">
      {/* Top Navigation Links */}
      <div className="flex justify-end gap-4 mb-8">
        <a href="#" className="text-[#000C66] hover:underline">Print</a>
        <span className="text-[#000C66]">|</span>
        <a href="#" className="text-[#000C66] hover:underline">Review Test</a>
        <span className="text-[#000C66]">|</span>
        <a href="#" className="text-[#000C66] hover:underline">Test Results</a>
      </div>

      {/* Top Section */}
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        {/* Left: Your Score */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          {/* Circular Progress Indicator */}
          <div className="flex justify-center mb-6">
            <div className="relative w-48 h-48">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                {/* Background circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#E0E0E0"
                  strokeWidth="8"
                />
                
                {/* Green progress (80%) */}
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#4CAF50"
                  strokeWidth="8"
                  strokeDasharray={`${2 * Math.PI * 45}`}
                  strokeDashoffset={`${2 * Math.PI * 45 * (1 - 0.8)}`}
                  strokeLinecap="round"
                />
                
                {/* Pink segment (remaining 20%) */}
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#FFB6C1"
                  strokeWidth="8"
                  strokeDasharray={`${2 * Math.PI * 45 * 0.2} ${2 * Math.PI * 45 * 0.8}`}
                  strokeDashoffset={`${-2 * Math.PI * 45 * 0.8}`}
                  strokeLinecap="round"
                />
              </svg>
              
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-5xl font-bold text-[#050A30]">80%</span>
              </div>
            </div>
          </div>

          {/* Your Score Heading */}
          <h2 className="text-2xl font-bold text-[#050A30] mb-6 text-center border-b-2 border-[#000C66] pb-2">
            Your Score
          </h2>

          {/* Score Summary */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-[#050A30] font-medium">Total Correct</span>
              <span className="bg-green-200 text-[#050A30] font-semibold px-4 py-2 rounded-lg">19</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[#050A30] font-medium">Total Incorrect</span>
              <span className="bg-red-200 text-[#050A30] font-semibold px-4 py-2 rounded-lg">19</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[#050A30] font-medium">Total Omitted</span>
              <span className="bg-yellow-200 text-[#050A30] font-semibold px-4 py-2 rounded-lg">19</span>
            </div>
          </div>
        </div>

        {/* Right: Answer changes */}
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold text-[#050A30] mb-6">Answer changes</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-[#050A30] font-medium">Correct to Incorrect</span>
              <span className="bg-gray-200 text-[#050A30] font-semibold px-4 py-2 rounded-lg">19</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[#050A30] font-medium">Incorrect to Correct</span>
              <span className="bg-gray-200 text-[#050A30] font-semibold px-4 py-2 rounded-lg"></span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[#050A30] font-medium">Incorrect to Incorrect</span>
              <span className="bg-gray-200 text-[#050A30] font-semibold px-4 py-2 rounded-lg"></span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section: Performance by Topic */}
      <div className="bg-[#F5E6D3] rounded-2xl p-6 shadow-lg">
        <h2 className="text-2xl font-bold text-[#050A30] mb-6">Performance by Topic</h2>
        
        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-[#050A30]">
                <th className="text-left py-4 px-4 text-[#050A30] font-semibold">Name</th>
                <th className="text-left py-4 px-4 text-[#050A30] font-semibold">Total Questions</th>
                <th className="text-left py-4 px-4 text-[#050A30] font-semibold">Correct</th>
                <th className="text-left py-4 px-4 text-[#050A30] font-semibold">Incorrect</th>
                <th className="text-left py-4 px-4 text-[#050A30] font-semibold">Omitted</th>
              </tr>
            </thead>
            <tbody>
              {topics.map((topic, index) => {
                const correctPercent = calculateProgress(topic.correct, topic.total);
                const incorrectPercent = calculateProgress(topic.incorrect, topic.total);
                
                return (
                  <tr key={index} className="border-b border-gray-300">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-32 h-4 bg-gray-200 rounded-full overflow-hidden">
                          <div className="h-full flex">
                            <div 
                              className="bg-green-500 h-full"
                              style={{ width: `${correctPercent}%` }}
                            />
                            <div 
                              className="bg-red-500 h-full"
                              style={{ width: `${incorrectPercent}%` }}
                            />
                          </div>
                        </div>
                        <span className="text-[#050A30] font-medium">{topic.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-[#050A30]">{topic.total}</td>
                    <td className="py-4 px-4 text-[#050A30]">{topic.correct}</td>
                    <td className="py-4 px-4 text-[#050A30]">{String(topic.incorrect).padStart(2, '0')}</td>
                    <td className="py-4 px-4 text-[#050A30]">{String(topic.omitted).padStart(2, '0')}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

