"use client";

import { Users, GraduationCap, ShoppingCart, Pencil, FileText, Award, Settings, HelpCircle, X } from 'lucide-react';

interface SidebarMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SidebarMenu({ isOpen, onClose }: SidebarMenuProps) {
  if (!isOpen) return null;

  const menuItems = [
    { icon: Users, text: 'Profile Management' },
    { icon: GraduationCap, text: 'Start Learning' },
    { icon: ShoppingCart, text: 'Cart' },
    { icon: Pencil, text: 'Exam Level Questions' },
    { icon: FileText, text: 'Revision' },
    { icon: Award, text: 'Mock Exams' },
    { icon: Settings, text: 'Settings' },
    { icon: HelpCircle, text: 'What is CFA' },
  ];

  return (
    <>
      {/* Overlay */}
      <div 
        className="fixed inset-0 bg-black/50 z-40"
        onClick={onClose}
      />
      
      {/* Menu */}
      <div className="fixed top-0 left-0 h-full w-80 bg-white shadow-2xl z-50 rounded-tr-3xl">
        {/* Close button */}
        <div className="flex justify-end p-4">
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Close menu"
          >
            <X className="w-6 h-6 text-[#050A30]" />
          </button>
        </div>

        {/* Menu Title */}
        <h2 className="text-3xl font-bold text-[#050A30] px-6 mb-6">Menu</h2>

        {/* Menu Items */}
        <nav className="px-6">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isLast = index === menuItems.length - 1;
            
            return (
              <div key={index}>
                <button className="w-full flex items-center gap-4 py-4 text-left hover:bg-gray-50 transition-colors">
                  <Icon className="w-6 h-6 text-[#050A30]" strokeWidth={2} />
                  <span className="text-[#050A30] font-medium text-lg">{item.text}</span>
                </button>
                {!isLast && <div className="border-b border-gray-300" />}
              </div>
            );
          })}
        </nav>
      </div>
    </>
  );
}

