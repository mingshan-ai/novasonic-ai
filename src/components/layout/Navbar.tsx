'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Zap } from 'lucide-react';

const navLinks = [
  { name: 'API Docs', href: '/api-docs' },
  { name: 'Models', href: '/api-docs#models' },
  { name: 'Pricing', href: '/#pricing' },
  { name: 'Playground', href: '/playground' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-surface-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 font-semibold text-lg">
            <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span>NovaSonic</span>
            <span className="text-brand-600">AI</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm text-surface-700 hover:text-brand-600 transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/dashboard"
              className="text-sm px-4 py-2 rounded-lg border border-surface-200 hover:border-brand-300 hover:text-brand-600 transition-all"
            >
              Sign In
            </Link>
            <Link
              href="/dashboard"
              className="text-sm px-4 py-2 rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-all"
            >
              Get Started Free
            </Link>
          </div>

          <button
            className="md:hidden p-2 text-surface-700"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-surface-200 bg-white px-4 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="block py-2 text-sm text-surface-700 hover:text-brand-600"
              onClick={() => setOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="flex gap-3 mt-4 pt-4 border-t border-surface-100">
            <Link href="/dashboard" className="flex-1 text-center text-sm py-2 rounded-lg border border-surface-200 hover:border-brand-300">
              Sign In
            </Link>
            <Link href="/dashboard" className="flex-1 text-center text-sm py-2 rounded-lg bg-brand-600 text-white">
              Get Started Free
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
