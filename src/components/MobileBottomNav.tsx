'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Radio, BookOpen, FileText, MapPin } from 'lucide-react';

export default function MobileBottomNav() {
  const pathname = usePathname() || '/';
  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/$/, '');

  const tabs = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/messages', label: 'Messages', icon: Radio },
    { href: '/devotions', label: 'Daily Word', icon: BookOpen },
    { href: '/notes', label: 'Notes', icon: FileText },
    { href: '/plan-a-visit', label: 'Visit', icon: MapPin },
  ];

  return (
    <nav
      aria-label="Mobile Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-compass-navy-deep/95 backdrop-blur-lg border-t border-white/10 px-2 pt-2 safe-area-pb shadow-[0_-4px_20px_rgba(0,0,0,0.2)]"
    >
      <div className="grid grid-cols-5 gap-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = normalizedPath === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-col items-center justify-center min-h-[48px] py-1.5 px-1 rounded-xl transition-all ${
                isActive
                  ? 'text-compass-cyan bg-white/10 font-bold'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-2'}`} />
              <span className="text-[11px] mt-0.5 tracking-tight leading-tight">{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
