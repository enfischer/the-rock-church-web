'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Heart, Calendar, BookOpen, Users, MapPin } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname() || '/';
  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/$/, '');

  const navLinks = [
    { href: '/plan-a-visit', label: 'Plan a Visit', highlight: true },
    { href: '/messages', label: 'Messages & Media' },
    { href: '/groups', label: 'The Rock Groups' },
    { href: '/events', label: 'Events' },
    { href: '/about', label: 'About & Faith' },
    { href: '/give', label: 'Give' },
  ];

  const mobileExtraLinks = [
    { href: '/devotions', label: 'Daily Devotions' },
    { href: '/notes', label: 'Service Notes' },
  ];

  return (
    <>
      {/* Top Pre-Header Bar */}
      <div className="bg-compass-navy-deep text-slate-300 text-xs py-2 px-4 border-b border-white/10 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span className="flex items-center gap-1.5 text-compass-cyan font-medium">
              <MapPin className="w-3.5 h-3.5" /> 1825 N Clairemont Ave, Eau Claire, WI
            </span>
            <span className="text-slate-500">•</span>
            <span>Saturdays @ 4:00PM (Coffee Socials: Before and After Services)</span>
          </div>
          <div className="flex items-center space-x-3">
            <a 
              href="https://wels.net" 
              target="_blank" 
              rel="noreferrer" 
              className="flex items-center gap-2 text-slate-200 hover:text-white transition-colors"
            >
              <span className="bg-white px-2 py-0.5 rounded-md shadow-sm inline-flex items-center">
                <img 
                  src="/branding/wels_logo.png" 
                  alt="WELS Logo" 
                  className="h-4 w-auto object-contain" 
                />
              </span>
              <span className="text-[11px] font-semibold text-slate-200">Wisconsin Evangelical Lutheran Synod</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <header className="sticky top-0 z-50 glass-nav border-b border-white/10 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-20">
            
            {/* Logo Lockup */}
            <Link href="/" className="flex items-center space-x-2.5 sm:space-x-3 group">
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white border border-white/30 flex items-center justify-center shadow-md group-hover:border-compass-cyan transition-colors p-1 overflow-hidden flex-shrink-0">
                <img
                  src="/branding/the_rock_logo_192.png"
                  alt="The Rock Lutheran Church Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <div className="flex items-baseline space-x-1.5 leading-none">
                  <span className="text-xl sm:text-2xl font-black tracking-wider text-white">THE ROCK</span>
                  <span className="text-[10px] font-bold text-compass-cyan tracking-widest uppercase">WELS</span>
                </div>
                <span className="text-[9px] sm:text-[10px] font-semibold text-slate-300 tracking-wider uppercase mt-1">
                  Built On The Unshakable
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav aria-label="Primary Navigation" className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link) => {
                const isActive = normalizedPath === link.href;
                if (link.highlight) {
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="ml-2 bg-gradient-to-r from-compass-teal to-compass-cyan text-compass-navy font-bold px-5 py-2.5 rounded-lg shadow-md hover:opacity-95 transition-all text-sm flex items-center gap-1.5"
                    >
                      <MapPin className="w-4 h-4" />
                      {link.label}
                    </Link>
                  );
                }
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-compass-cyan font-bold bg-white/10'
                        : 'text-slate-200 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-slate-200 hover:text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-compass-cyan"
                aria-label="Toggle Menu"
                aria-expanded={isOpen}
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Dropdown Drawer */}
        {isOpen && (
          <div className="lg:hidden bg-compass-navy-deep border-b border-white/10 px-4 pt-3 pb-6 space-y-1.5 max-h-[80vh] overflow-y-auto shadow-2xl">
            {[...navLinks, ...mobileExtraLinks].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3.5 rounded-xl text-base font-medium transition-colors ${
                  'highlight' in link && link.highlight
                    ? 'bg-gradient-to-r from-compass-teal to-compass-cyan text-compass-navy font-bold text-center mb-2'
                    : normalizedPath === link.href
                    ? 'text-compass-cyan bg-white/10 font-bold'
                    : 'text-slate-200 hover:bg-white/5'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </header>
    </>
  );
}
