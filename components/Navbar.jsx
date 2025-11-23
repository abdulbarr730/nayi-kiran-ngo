'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HandHeart, Menu, X, Heart } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname(); // To highlight active page

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Campaigns', href: '/campaigns' },
    { name: 'Volunteer', href: '/volunteer' },
    { name: 'Admin', href: '/admin' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ease-out ${isScrolled ? 'py-3' : 'py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`rounded-full px-6 py-3 flex justify-between items-center transition-all ${isScrolled ? 'bg-emerald-900/95 backdrop-blur-md shadow-xl text-white' : 'bg-transparent text-emerald-950'}`}>
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 cursor-pointer">
            <div className={`p-2 rounded-full ${isScrolled ? 'bg-amber-500' : 'bg-emerald-900'}`}>
              <HandHeart className={`h-5 w-5 ${isScrolled ? 'text-white' : 'text-amber-50'}`} />
            </div>
            <span className="font-serif font-bold text-xl tracking-tight">Nayi<span className="text-amber-500">Kiran</span></span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                className={`text-sm font-medium uppercase tracking-wider transition-colors ${pathname === link.href ? 'text-amber-500 font-bold' : 'hover:text-amber-500'}`}
              >
                {link.name}
              </Link>
            ))}
            <button className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-2.5 rounded-full font-bold text-sm transition-transform hover:scale-105 flex items-center gap-2 shadow-lg shadow-amber-500/20">
              Donate <Heart className="h-4 w-4 fill-white" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-1">
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 w-full p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-stone-100 p-4 flex flex-col gap-4 text-emerald-900">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-serif font-bold p-2 hover:bg-stone-50 rounded-lg"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;