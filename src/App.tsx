/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FileText,
  Shield,
  Users,
  Activity,
  HelpCircle,
  Megaphone,
  Sparkles,
  Mail,
  Bug,
  Lightbulb,
  History,
  CalendarRange,
  Scale,
  Menu,
  X,
  ExternalLink,
  Github,
  MessageSquare,
  Globe
} from 'lucide-react';

import { CategoryId } from './types';

// Import Views
import TermsOfService from './components/TermsOfService';
import PrivacyPolicy from './components/PrivacyPolicy';
import CommunityGuidelines from './components/CommunityGuidelines';
import TrustCenter from './components/TrustCenter';
import HelpCenter from './components/HelpCenter';
import AnnouncementsView from './components/AnnouncementsView';
import AboutView from './components/AboutView';
import ContactView from './components/ContactView';
import BugReportsView from './components/BugReportsView';
import FeatureRequestsView from './components/FeatureRequestsView';
import ChangelogView from './components/ChangelogView';
import RoadmapView from './components/RoadmapView';
import LegalView from './components/LegalView';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('Terms of Service');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Categories list with details
  const categories: { id: CategoryId; label: string; icon: any; color: string; bg: string }[] = [
    { id: 'Terms of Service', label: 'Terms of Service', icon: FileText, color: 'text-indigo-600 dark:text-indigo-400', bg: 'bg-indigo-50 dark:bg-indigo-950/30' },
    { id: 'Privacy Policy', label: 'Privacy Policy', icon: Shield, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-950/30' },
    { id: 'Community Guidelines', label: 'Community Guidelines', icon: Users, color: 'text-violet-600 dark:text-violet-400', bg: 'bg-violet-50 dark:bg-violet-950/30' },
    { id: 'Trust Center', label: 'Trust Center', icon: Activity, color: 'text-teal-600 dark:text-teal-400', bg: 'bg-teal-50 dark:bg-teal-950/30' },
    { id: 'Help Center', label: 'Help Center', icon: HelpCircle, color: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-50 dark:bg-orange-950/30' },
    { id: 'Announcements', label: 'Announcements', icon: Megaphone, color: 'text-pink-600 dark:text-pink-400', bg: 'bg-pink-50 dark:bg-pink-950/30' },
    { id: 'About Talko', label: 'About Talko', icon: Sparkles, color: 'text-sky-600 dark:text-sky-400', bg: 'bg-sky-50 dark:bg-sky-950/30' },
    { id: 'Contact', label: 'Contact', icon: Mail, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-950/30' },
    { id: 'Bug Reports', label: 'Bug Reports', icon: Bug, color: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-50 dark:bg-rose-950/30' },
    { id: 'Feature Requests', label: 'Feature Requests', icon: Lightbulb, color: 'text-yellow-600 dark:text-yellow-400', bg: 'bg-yellow-50 dark:bg-yellow-950/30' },
    { id: 'Changelog', label: 'Changelog', icon: History, color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-50 dark:bg-purple-950/30' },
    { id: 'Roadmap', label: 'Roadmap', icon: CalendarRange, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-950/30' },
    { id: 'Legal', label: 'Legal', icon: Scale, color: 'text-gray-600 dark:text-gray-400', bg: 'bg-gray-100 dark:bg-gray-900' }
  ];

  const renderActiveView = () => {
    switch (activeCategory) {
      case 'Terms of Service':
        return <TermsOfService />;
      case 'Privacy Policy':
        return <PrivacyPolicy />;
      case 'Community Guidelines':
        return <CommunityGuidelines />;
      case 'Trust Center':
        return <TrustCenter />;
      case 'Help Center':
        return <HelpCenter />;
      case 'Announcements':
        return <AnnouncementsView />;
      case 'About Talko':
        return <AboutView />;
      case 'Contact':
        return <ContactView />;
      case 'Bug Reports':
        return <BugReportsView />;
      case 'Feature Requests':
        return <FeatureRequestsView />;
      case 'Changelog':
        return <ChangelogView />;
      case 'Roadmap':
        return <RoadmapView />;
      case 'Legal':
        return <LegalView />;
      default:
        return <TermsOfService />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50/70 text-gray-800 dark:bg-gray-950 dark:text-gray-200 font-sans flex flex-col selection:bg-indigo-100 dark:selection:bg-indigo-950/50">
      {/* Upper Brand Header */}
      <header className="sticky top-0 z-40 bg-white/80 border-b border-gray-100 backdrop-blur-md px-4 py-3 md:px-8 flex items-center justify-between dark:bg-gray-950/80 dark:border-gray-900">
        <div className="flex items-center gap-3">
          {/* Mobile Hamburguer Trigger */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-600 cursor-pointer dark:bg-gray-900 dark:text-gray-300 transition-all border border-gray-100 dark:border-gray-800"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-indigo-600 flex items-center justify-center shadow-md shadow-indigo-200 dark:shadow-none">
              <MessageSquare className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="font-display font-black tracking-wider text-gray-900 text-lg dark:text-white flex items-center gap-1.5">
                TALKO
                <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-4xs font-bold text-indigo-600 tracking-normal dark:bg-indigo-950/60 dark:text-indigo-400">
                  V1
                </span>
              </span>
              <p className="text-4xs text-gray-400 uppercase font-bold tracking-widest leading-none">Information Hub</p>
            </div>
          </div>
        </div>

        {/* Global actions */}
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-4xs font-bold uppercase text-emerald-600 border border-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-900/30">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            TÜM SERVISLER AKTİF
          </span>

          <a
            href="https://github.com"
            target="_blank"
            referrerPolicy="no-referrer"
            className="hidden sm:flex items-center gap-1.5 rounded-xl border border-gray-100 bg-white px-3 py-1.5 text-xs font-semibold text-gray-600 hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300 transition-all shadow-2xs"
          >
            <Github className="h-3.5 w-3.5" />
            GitHub
          </a>
        </div>
      </header>

      {/* Main content grid */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex flex-col md:flex-row p-4 md:p-6 lg:p-8 gap-6">
        
        {/* Desktop Sidebar (Left) */}
        <aside className="hidden md:block md:w-64 lg:w-72 shrink-0">
          <div className="sticky top-20 space-y-4">
            <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm dark:bg-gray-950/40 dark:border-gray-900">
              <span className="block text-4xs font-bold text-gray-400 uppercase tracking-widest mb-3.5 px-2">KATEGORİLER</span>
              <nav className="space-y-1">
                {categories.map((cat) => {
                  const Icon = cat.icon;
                  const isSelected = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold transition-all cursor-pointer border ${
                        isSelected
                          ? 'bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-100 dark:shadow-none'
                          : 'border-transparent text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-900 dark:hover:text-gray-200'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className={`p-1 rounded-md shrink-0 ${isSelected ? 'bg-white/20 text-white' : `${cat.bg} ${cat.color}`}`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className="font-display font-bold tracking-tight text-left leading-tight">{cat.label}</span>
                      </div>
                      {!isSelected && (
                        <ChevronRight className="h-3 w-3 opacity-0 group-hover:opacity-100 text-gray-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Minor info card */}
            <div className="rounded-2xl border border-gray-100 bg-linear-to-b from-gray-50 to-white/10 p-4.5 dark:border-gray-900 dark:from-gray-900/30 dark:to-gray-950/10 text-center space-y-2.5">
              <Globe className="h-5 w-5 mx-auto text-gray-400 dark:text-gray-500" />
              <div>
                <h5 className="text-2xs font-bold text-gray-900 dark:text-white uppercase tracking-wider">Talko Topluluğu</h5>
                <p className="text-4xs text-gray-400 mt-0.5 leading-relaxed">Özgürce seslen, dilediğince paylaş. Talko ailesine hoş geldiniz.</p>
              </div>
              <button
                onClick={() => setActiveCategory('About Talko')}
                className="w-full rounded-xl bg-gray-900/5 hover:bg-gray-900/10 dark:bg-white/5 dark:hover:bg-white/10 text-3xs font-bold py-2 text-gray-700 dark:text-gray-300 cursor-pointer transition-all flex items-center justify-center gap-1.5"
              >
                Hakkımızda Daha Fazlası
                <ExternalLink className="h-2.5 w-2.5" />
              </button>
            </div>
          </div>
        </aside>

        {/* Mobile Horizontal Navigation & Categories Menu (Swipable) */}
        <div className="md:hidden overflow-x-auto shrink-0 scrollbar-none -mx-4 px-4 pb-1">
          <div className="flex gap-1.5">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer transition-all border shrink-0 ${
                    isSelected
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                      : 'bg-white border-gray-100 text-gray-600 dark:bg-gray-950 dark:border-gray-900 dark:text-gray-400'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Content Pane */}
        <main className="flex-1 min-w-0">
          <div className="bg-white rounded-2xl border border-gray-100 p-5 md:p-8 shadow-xs dark:bg-gray-950/40 dark:border-gray-900 min-h-[500px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {renderActiveView()}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="mt-auto border-t border-gray-100 bg-white/40 py-6 text-center text-xs text-gray-400 dark:border-gray-900 dark:bg-gray-950/30">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p className="font-display font-semibold tracking-wide text-gray-600 dark:text-gray-300">
            Talko İletişim Teknolojileri A.Ş. © 2026. Tüm hakları saklıdır.
          </p>
          <div className="flex justify-center gap-4 flex-wrap text-3xs text-gray-400 dark:text-gray-500 font-medium">
            <button onClick={() => setActiveCategory('Terms of Service')} className="hover:underline hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer">Kullanım Şartları</button>
            <span>•</span>
            <button onClick={() => setActiveCategory('Privacy Policy')} className="hover:underline hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer">Gizlilik Politikası</button>
            <span>•</span>
            <button onClick={() => setActiveCategory('Community Guidelines')} className="hover:underline hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer">Topluluk Kuralları</button>
            <span>•</span>
            <button onClick={() => setActiveCategory('Legal')} className="hover:underline hover:text-indigo-600 dark:hover:text-indigo-400 cursor-pointer">Yasal Bilgiler</button>
          </div>
        </div>
      </footer>

      {/* Mobile Drawer Slide-in Sidebar overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black z-50 md:hidden"
            />

            {/* Sliding Drawer Content */}
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', bounce: 0, duration: 0.3 }}
              className="fixed inset-y-0 left-0 w-72 bg-white dark:bg-gray-950 z-50 md:hidden border-r border-gray-100 dark:border-gray-900 flex flex-col justify-between p-5"
            >
              <div className="space-y-5 overflow-y-auto max-h-[85vh] pr-1">
                {/* Header branding */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                      <MessageSquare className="h-4.5 w-4.5 text-white" />
                    </div>
                    <div>
                      <span className="font-display font-black text-base text-gray-900 dark:text-white">TALKO V1</span>
                      <p className="text-5xs text-gray-400 uppercase tracking-widest font-bold leading-none">Info Hub</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-gray-50 hover:bg-gray-100 text-gray-500 cursor-pointer dark:bg-gray-900 dark:text-gray-400"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Categories */}
                <div className="space-y-1">
                  <span className="block text-5xs font-bold text-gray-400 uppercase tracking-widest mb-2 px-1">MENÜ</span>
                  <nav className="space-y-1">
                    {categories.map((cat) => {
                      const Icon = cat.icon;
                      const isSelected = activeCategory === cat.id;
                      return (
                        <button
                          key={cat.id}
                          onClick={() => {
                            setActiveCategory(cat.id);
                            setMobileMenuOpen(false);
                          }}
                          className={`w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold transition-all cursor-pointer border ${
                            isSelected
                              ? 'bg-indigo-600 border-indigo-600 text-white'
                              : 'border-transparent text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-900'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <Icon className={`h-4 w-4 ${isSelected ? 'text-white' : cat.color}`} />
                            <span className="font-display font-bold text-left leading-tight">{cat.label}</span>
                          </div>
                        </button>
                      );
                    })}
                  </nav>
                </div>
              </div>

              {/* Bottom minor details */}
              <div className="pt-4 border-t border-gray-100 dark:border-gray-900 space-y-2">
                <span className="inline-flex items-center gap-1 text-5xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 dark:text-emerald-400 px-2 py-0.5 rounded-full uppercase">
                  ● Tüm Sistemler Çevrimiçi
                </span>
                <p className="text-5xs text-gray-400 leading-normal">Talko İletişim Teknolojileri A.Ş.</p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

// Chevron helper icon definition
function ChevronRight(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}
