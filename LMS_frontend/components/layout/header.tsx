"use client";

import { useState } from 'react';
import Link from 'next/link'
import { Menu, Search, ShoppingCart, User, Bell } from 'lucide-react'
import { Logo } from '@/components/icons/logo'
import { SidebarMenu } from './sidebar-menu'
import { SearchBar } from './search-bar'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <>
      <SidebarMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      <SearchBar isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      
      <header className="bg-[#EDF7FF] shadow-sm">
        <div className="w-full py-[15px] px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Left: Hamburger Menu */}
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="text-blue-600 p-2 hover:bg-blue-50 rounded-full transition-colors" 
              aria-label="Menu"
            >
              <Menu className="w-7 h-7" strokeWidth={2.5} />
            </button>

            {/* Center: Logo */}
            <Link href="/" className="flex items-center gap-3">
              <Logo />
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-normal text-blue-800">BLUE</span>
                <span className="text-5xl font-normal text-blue-400">NELUMBO</span>
              </div>
            </Link>

            {/* Right: Action Icons */}
            <div className="flex items-center gap-2">
              <IconButton 
                icon={Search} 
                label="Search" 
                onClick={() => setIsSearchOpen(true)}
              />
              <IconButton icon={ShoppingCart} label="Cart" />
              <IconButton icon={User} label="Account" />
              <IconButton icon={Bell} label="Notifications" />
            </div>
          </div>
        </div>
      </header>
    </>
  )
}

// Simple icon button component
interface IconButtonProps {
  icon: React.ElementType
  label: string
  badge?: number
  onClick?: () => void
}

function IconButton({ icon: Icon, label, badge, onClick }: IconButtonProps) {
  return (
    <button
      onClick={onClick}
      className="relative p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition"
      aria-label={label}
    >
      <Icon className="w-5 h-5" strokeWidth={2} />
      
      {/* Badge */}
      {badge && badge > 0 && (
        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
          {badge > 9 ? '9+' : badge}
        </span>
      )}
    </button>
  )
}