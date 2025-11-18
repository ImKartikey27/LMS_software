// components/TopicAccordion.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';

interface Subheading {
  name: string;
  status?: 'red' | 'green' | null;
  progress: number;
}

interface TopicAccordionProps {
  topicName: string;
  topicProgress: number;
  overallProgress: number;
  subheadings: Subheading[];
  badgeColors?: string[];
}

export default function TopicAccordion({
  topicName = "Introduction to Capital Markets",
  topicProgress = 30,
  overallProgress = 0,
  subheadings = [],
  badgeColors = ['bg-orange-500', 'bg-yellow-400', 'bg-green-500']
}: TopicAccordionProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const statusColors = {
    red: 'bg-red-500',
    green: 'bg-green-500'
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div 
        className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-full px-8 py-4 flex items-center justify-between cursor-pointer hover:shadow-lg transition-shadow"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        {/* Left: Topic Progress */}
        <div className="flex items-center gap-6">
          <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center shadow-md">
            <span className="text-lg font-bold text-gray-800">{topicProgress}%</span>
          </div>
          
          <h3 className="text-white text-2xl font-semibold">
            Topic: {topicName}
          </h3>
        </div>

        {/* Right: Overall Progress, Badges, Chevron */}
        <div className="flex items-center gap-6">
          {/* Overall Progress Circle */}
          <div className="bg-white rounded-full w-16 h-16 flex flex-col items-center justify-center shadow-md">
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-sm font-bold text-gray-800">{overallProgress}%</span>
          </div>

          {/* Badge Colors */}
          <div className="flex gap-2">
            {badgeColors.map((color, index) => (
              <div 
                key={index}
                className={`${color} w-10 h-10 rounded-full shadow-md`}
              />
            ))}
          </div>

          {/* Chevron Icon */}
          <svg 
            className={`w-8 h-8 text-white transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {/* Expandable Content */}
      <div 
        className={`overflow-hidden transition-all duration-300 ${
          isExpanded ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-white rounded-b-3xl shadow-inner">
          <div className="p-6 space-y-3">
            {subheadings.map((subheading, index) => {
              // Create query params for navigation
              const queryParams = new URLSearchParams({
                topic: topicName,
                subheading: subheading.name,
                progress: subheading.progress.toString()
              });

              return (
                <Link
                  key={index}
                  href={`/exam-prep-modules/readings/outcomes/notes?${queryParams.toString()}`}
                  className="block"
                >
                  <div className="bg-gradient-to-r from-blue-50 to-white rounded-xl px-6 py-4 flex items-center justify-between hover:shadow-md hover:scale-[1.01] transition-all cursor-pointer">
                    <div className="flex items-center gap-4">
                      <span className="text-xl font-semibold text-gray-800">
                        {subheading.name}
                      </span>
                      
                      {/* Status Dot */}
                      {subheading.status && (
                        <div className={`${statusColors[subheading.status]} w-5 h-5 rounded-full shadow-sm`} />
                      )}
                    </div>

                    {/* Progress Circle */}
                    <div className="bg-blue-600 rounded-full w-16 h-16 flex items-center justify-center shadow-lg">
                      <span className="text-white text-sm font-bold">{subheading.progress}%</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}