"use client";

import { Search, X } from 'lucide-react';

interface SearchBarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchBar({ isOpen, onClose }: SearchBarProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/50 z-40"
        onClick={onClose}
      />
      
      {/* Search Bar */}
      <div className="fixed top-20 left-1/2 -translate-x-1/2 w-full max-w-2xl z-50 px-4">
        <div className="relative bg-white rounded-lg border-2 border-black shadow-2xl">
          <div className="flex items-center px-4 py-3">
            <Search className="w-6 h-6 text-[#000C66] mr-3" />
            <input
              type="text"
              placeholder="Search for Keywords"
              className="flex-1 text-[#050A30] placeholder-gray-400 focus:outline-none text-lg"
              readOnly
            />
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors ml-2"
              aria-label="Close search"
            >
              <X className="w-5 h-5 text-[#050A30]" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

