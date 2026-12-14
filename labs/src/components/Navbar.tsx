import React, { useState } from 'react';
import type { SupportedLocale } from '../types/i18n';
import { i18nRegistry } from '../types/i18n';
import { Menu, X, Shield, Terminal } from 'lucide-react';

interface NavbarProps {
  currentLocale: SupportedLocale;
  onLocaleChange: (locale: SupportedLocale) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentLocale, onLocaleChange }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = i18nRegistry[currentLocale].nav;

  const navLinks = [
    { label: t.home, href: '#home' },
    { label: t.caseStudies, href: '#case-studies' },
    { label: t.flagshipDemo, href: '#prototype' },
    { label: 'F&B Ops', href: '#foodops' },
    { label: 'Warehouse', href: '#warehouse' },
    { label: 'Enterprise', href: '#enterprise' },
    { label: t.methodology, href: '#methodology' },
    { label: t.architecture, href: '#architecture' },
    { label: t.about, href: '#about' },
    { label: t.credentials, href: '#credentials' },
    { label: t.contact, href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#home" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-cyan-950 border border-cyan-500/50 flex items-center justify-center text-cyan-400 group-hover:border-cyan-400 transition-colors shadow-sm">
            <Terminal className="w-4 h-4" />
          </div>
          <div className="flex flex-col">
            <span className="font-mono font-bold text-sm tracking-tight text-white group-hover:text-cyan-300 transition-colors">
              openscience<span className="text-cyan-400">AI</span>
            </span>
            <span className="text-[10px] font-mono text-slate-400 -mt-1 hidden sm:inline">
              Applied Engineering & Open Research
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 text-xs font-medium font-mono text-slate-300">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-cyan-400 transition-colors py-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Locale & CTA Controls */}
        <div className="flex items-center gap-3">
          {/* Language Switcher */}
          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg p-0.5 text-xs font-mono">
            <button
              onClick={() => onLocaleChange('en')}
              className={`px-2 py-1 rounded transition-colors ${
                currentLocale === 'en'
                  ? 'bg-cyan-500 text-slate-950 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => onLocaleChange('pt')}
              className={`px-2 py-1 rounded transition-colors ${
                currentLocale === 'pt'
                  ? 'bg-cyan-500 text-slate-950 font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              PT
            </button>
          </div>

          <a
            href="#prototype"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-950/70 text-cyan-300 text-xs font-mono font-medium border border-cyan-800 hover:border-cyan-500 hover:bg-cyan-900/50 transition-all"
          >
            <Shield className="w-3.5 h-3.5 text-cyan-400" />
            <span>Launch Prototype</span>
          </a>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-slate-400 hover:text-white rounded-lg focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-950 border-b border-slate-800 px-4 py-4 space-y-2 font-mono text-xs animate-fadeIn">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-slate-300 hover:text-cyan-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
