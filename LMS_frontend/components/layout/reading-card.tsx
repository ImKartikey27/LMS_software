// components/ReadingCard.tsx
import Image from 'next/image';
import Link from 'next/link';

interface ReadingCardProps {
  readingName: string;
  readingNumbers: number[];
  progressValue: number;
  imageSrc?: string;
}

export default function ReadingCard({ 
  readingName = "Introduction to Financial Markets",
  readingNumbers = [3, 5, 7],
  progressValue = 30,
  imageSrc = "/readings-img1.png"
}: ReadingCardProps) {

  const badgeColors = [
    'bg-orange-500',
    'bg-green-500', 
    'bg-yellow-400'
  ];

  // Create query params for navigation
  const queryParams = new URLSearchParams({
    reading: readingName,
    numbers: readingNumbers.join(','),
    progress: progressValue.toString()
  });

  return (
    <Link 
      href={`/exam-prep-modules/readings/outcomes?${queryParams.toString()}`}
      className="block transition-transform hover:scale-[1.02] hover:shadow-xl w-full"
    >
      <div className='w-full bg-[#004491] rounded-3xl rounded-tr-none p-5 flex gap-2 relative cursor-pointer'>
        <Image
          src={imageSrc}
          alt={readingName}
          width={200}
          height={200}
        />
        <h2 className='font-bold text-3xl text-white'>{readingName}</h2>
        
        {/* Circular Progress Indicator */}
        <div className="absolute -top-4 -right-4 z-10">
          <div className="relative w-20 h-20 bg-white rounded-full shadow-md">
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
        
        {/* Reading Number Badges */}
        <div className="absolute top-0 right-24 flex">
          {readingNumbers.map((num, index) => (
            <div
              key={index}
              className={`${badgeColors[index]} w-5 h-8 rounded-b-full flex items-center justify-center shadow-md`}
            >
              <span className="text-white text-sm">{num}</span>
            </div>
          ))}
        </div>
      </div>
    </Link>
  );
}