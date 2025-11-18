// components/ModuleCard.tsx
import Image from 'next/image';
import Link from 'next/link';

interface ModuleCardProps {
  title: string;
  weightage: number;
  moduleNumbers: number[];
  progressValue: number;
  imageSrc?: string;
}

export default function ModuleCard({ 
  title = "Ethical & Professional Standards",
  weightage = 15,
  moduleNumbers = [3, 5, 7],
  progressValue = 30,
  imageSrc = "/modules-img1.png"
}: ModuleCardProps) {

  const badgeColors = [
    'bg-orange-500',
    'bg-green-500', 
    'bg-yellow-400'
  ];

  // Create query params - only title, modules, and progress
  const queryParams = new URLSearchParams({
    title,
    modules: moduleNumbers.join(','),
    progress: progressValue.toString()
  });

  return (
    <Link 
      href={`/exam-prep-modules/readings?${queryParams.toString()}`}
      className="block transition-transform hover:scale-105 hover:shadow-2xl"
    >
      <div className="w-80 max-h-150">
        {/* Main container with blue gradient */}
        <div className="bg-gradient-to-b from-blue-700 to-blue-900 rounded-3xl rounded-tr-none pt-8 pb-0 cursor-pointer">
          
          {/* White card container with image */}
          <div className="mx-8 bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl rounded-tr-none relative h-72 shadow-lg overflow-hidden">
            
            {/* Number Badges - Top Right */}
            <div className="absolute top-0 right-0 flex z-10">
              {moduleNumbers.map((num, index) => (
                <div
                  key={index}
                  className={`${badgeColors[index]} w-8 h-12 rounded-b-2xl flex items-center justify-center shadow-md`}
                >
                  <span className="text-white text-lg font-bold">{num}</span>
                </div>
              ))}
            </div>

            {/* Center Image */}
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <div className="relative w-full h-full">
                <Image
                  src={imageSrc}
                  alt={title}
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            {/* Circular Progress Indicator - Bottom Left */}
            <div className="absolute bottom-4 left-4 z-10">
              <div className="relative w-16 h-16 bg-white rounded-full shadow-md">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  {/* Background circle */}
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="#D1D5DB"
                    strokeWidth="8"
                  />
                  
                  {/* Progress arc */}
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="#4ADE80"
                    strokeWidth="8"
                    strokeDasharray={`${2 * Math.PI * 42}`}
                    strokeDashoffset={`${2 * Math.PI * 42 * (1 - progressValue / 100)}`}
                    strokeLinecap="round"
                  />
                </svg>
                
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-sm font-bold text-gray-700">{progressValue}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Title Section */}
          <div className="py-8 px-2">
            <h2 className="text-white text-xl font-bold leading-tight text-center">
              {title}
            </h2>
          </div>

          {/* Weightage Bar */}
          <div className="bg-cyan-200 rounded-b-3xl py-2 px-6 text-center">
            <p className="text-gray-900 text-sm font-semibold tracking-wider uppercase">
              WEIGHTAGE: {weightage}%
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}