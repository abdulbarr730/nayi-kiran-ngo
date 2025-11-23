import React from 'react';
import Link from 'next/link';
import { HandHeart, MapPin, Phone, Mail, Instagram, Twitter, Facebook } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-emerald-950 text-emerald-100 py-16 border-t border-emerald-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* 1. Brand Column */}
          <div className="col-span-1 md:col-span-1 space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="p-2 rounded-full bg-amber-500 text-white group-hover:rotate-12 transition-transform">
                <HandHeart className="h-5 w-5" />
              </div>
              <span className="font-serif font-bold text-2xl text-white">Nayi<span className="text-amber-500">Kiran</span></span>
            </Link>
            <p className="text-sm opacity-80 leading-relaxed">
              A registered non-profit organization based in New Delhi, dedicated to uplifting the marginalized communities of the National Capital Region.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="hover:text-amber-500 transition-colors"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="hover:text-amber-500 transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="hover:text-amber-500 transition-colors"><Facebook className="h-5 w-5" /></a>
            </div>
          </div>

          {/* 2. Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-xs">Quick Links</h4>
            <ul className="space-y-3 text-sm opacity-80">
              <li><Link href="/about" className="hover:text-amber-500 transition-colors">Our Story</Link></li>
              <li><Link href="/campaigns" className="hover:text-amber-500 transition-colors">Active Campaigns</Link></li>
              <li><Link href="/volunteer" className="hover:text-amber-500 transition-colors">Join as Volunteer</Link></li>
              <li><Link href="/admin" className="hover:text-amber-500 transition-colors">Staff Portal</Link></li>
            </ul>
          </div>

          {/* 3. Contact Info (Your Details) */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-xs">Contact Us</h4>
            <ul className="space-y-4 text-sm opacity-80">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-amber-500 shrink-0" /> 
                <span>Plot 45, Pocket 2,<br/>Vasant Kunj, New Delhi - 110070</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-amber-500 shrink-0" /> 
                <span>+91 74799 34706</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-amber-500 shrink-0" /> 
                <span>abdulbarr730@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* 4. Newsletter */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-xs">Newsletter</h4>
            <p className="text-xs opacity-70 mb-4">Get updates on our winter drives.</p>
            <div className="flex flex-col gap-2">
              <input type="email" placeholder="Email Address" className="w-full px-4 py-3 rounded-lg bg-emerald-900 border border-emerald-800 focus:outline-none focus:border-amber-500 text-white text-sm" />
              <button className="bg-amber-500 text-emerald-950 font-bold py-2 rounded-lg hover:bg-amber-400 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        
        {/* Copyright Row */}
        <div className="border-t border-emerald-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs opacity-60">
          <p>&copy; 2025 Nayi Kiran Foundation. Built by Abdul Barr.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">80G Certificate</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;