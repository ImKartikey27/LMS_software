// components/ReadingModuleHeader.tsx
import Image from 'next/image';

interface ReadingModuleHeaderProps {
  title?: string;
  moduleNumbers?: number[];
  progressValue?: number;
}

export default function ReadingModuleHeader({ 
  title = "Financial Statement analysis",
  moduleNumbers = [3, 5, 7],
  progressValue = 30
}: ReadingModuleHeaderProps) {

  const badgeColors = [
    'bg-orange-500',
    'bg-green-500', 
    'bg-yellow-400'
  ];

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Main container with purple gradient */}
      <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-purple-700 rounded-3xl rounded-tr-none pt-2 pb-6">
        
        {/* White card container */}
        <div className='bg-[url("/modules-long-img.png")] bg-fit bg-center bg-no-repeat rounded-lg rounded-tr-none m-8 mb-4 shadow-lg h-40'>
          <div className="flex h-full justify-between gap-4">
            
            {/* Left: Circular Progress Indicator */}
            <div className="flex justify-center m-2 self-end">
              <div className="relative w-14 h-14">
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
                  
                  {/* Green progress */}
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="#4CAF50"
                    strokeWidth="8"
                    strokeDasharray={`${2 * Math.PI * 45}`}
                    strokeDashoffset={`${2 * Math.PI * 45 * (1 - progressValue / 100)}`}
                    strokeLinecap="round"
                  />
                  
                  {/* Pink segment */}
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="#FFB6C1"
                    strokeWidth="8"
                    strokeDasharray={`${2 * Math.PI * 45 * (1 - progressValue / 100)} ${2 * Math.PI * 45 * (progressValue / 100)}`}
                    strokeDashoffset={`${-2 * Math.PI * 45 * (progressValue / 100)}`}
                    strokeLinecap="round"
                  />
                </svg>
                
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-sm font-bold text-[#050A30]">{progressValue}%</span>
                </div>
              </div>
            </div>

            {/* Right: Number Badges */}
            <div className="flex self-start">
              {moduleNumbers.map((num, index) => (
                <div
                  key={index}
                  className={`${badgeColors[index]} w-5 h-8 rounded-b-full flex items-center justify-center shadow-md`}
                >
                  <span className="text-white text-sm">{num}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-white text-3xl font-bold text-center mb-6">
          {title}
        </h2>

        {/* Empty space where you can add your own content */}
        <div className="px-8">
          {/* You can place your custom content here */}
        </div>
      </div>
    </div>
  );
}