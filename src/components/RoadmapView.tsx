/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CalendarRange, Sparkles, Sliders, Milestone, Rocket } from 'lucide-react';
import { ROADMAP_DATA } from '../data/mockData';

export default function RoadmapView() {
  const [activeTab, setActiveTab] = useState<'Tümü' | 'Şimdi' | 'Yakında' | 'Gelecekte'>('Tümü');

  const filteredRoadmap = ROADMAP_DATA.filter((item) => {
    if (activeTab === 'Tümü') return true;
    return item.status === activeTab;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Şimdi':
        return 'bg-blue-500 text-white dark:bg-blue-600';
      case 'Yakında':
        return 'bg-purple-500 text-white dark:bg-purple-600';
      default: // Gelecekte
        return 'bg-gray-400 text-white dark:bg-gray-600';
    }
  };

  const getCategoryBadge = (cat: string) => {
    switch (cat) {
      case 'Güvenlik':
        return 'bg-red-50 text-red-600 dark:bg-red-950/30 dark:text-red-400';
      case 'Altyapı':
        return 'bg-teal-50 text-teal-600 dark:bg-teal-950/30 dark:text-teal-400';
      case 'Mobil':
        return 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/30 dark:text-indigo-400';
      case 'Tasarım':
        return 'bg-pink-50 text-pink-600 dark:bg-pink-950/30 dark:text-pink-400';
      default: // Sosyal
        return 'bg-sky-50 text-sky-600 dark:bg-sky-950/30 dark:text-sky-400';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div className="border-b border-gray-100 pb-5 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400">
            <CalendarRange className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 font-display">GELIŞIM PLANI</span>
            <h1 className="font-display text-2xl font-bold text-gray-900 md:text-3xl dark:text-white">
              Roadmap
            </h1>
          </div>
        </div>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Geliştirme hedeflerimiz ve planlanan yenilikler. Talko V1 platformunu sürekli dinamik tutmak için çeyreklik bazda çalışıyoruz.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-1.5 border-b border-gray-50 pb-2 dark:border-gray-900/50 overflow-x-auto scrollbar-none">
        {(['Tümü', 'Şimdi', 'Yakında', 'Gelecekte'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              activeTab === tab
                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400'
                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-900'
            }`}
          >
            {tab === 'Tümü' ? 'Tüm Planlar' : tab}
          </button>
        ))}
      </div>

      {/* Roadmap Items Grid / List */}
      <div className="grid gap-4.5 sm:grid-cols-2">
        {filteredRoadmap.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2, delay: index * 0.05 }}
            className="group relative rounded-2xl border border-gray-100 bg-white p-5 shadow-xs hover:border-emerald-100 hover:shadow-md dark:border-gray-800 dark:bg-gray-950/40 dark:hover:border-emerald-900/30 transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className={`rounded-md px-2 py-0.5 text-4xs font-bold uppercase tracking-wider ${getStatusColor(item.status)}`}>
                  {item.status}
                </span>
                <span className="font-mono text-xs font-bold text-gray-400 dark:text-gray-500">
                  {item.quarter}
                </span>
              </div>

              <h3 className="font-display font-bold text-gray-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                {item.title}
              </h3>

              <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-gray-50 dark:border-gray-900/40 flex items-center justify-between">
              <span className={`rounded-md px-1.5 py-0.5 text-4xs font-bold ${getCategoryBadge(item.category)}`}>
                {item.category}
              </span>
              <span className="text-3xs text-gray-400 dark:text-gray-500 flex items-center gap-1 font-semibold">
                <Milestone className="h-3 w-3" />
                Hedeflenen Aşama
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Vision Statement box */}
      <div className="rounded-2xl border border-emerald-50 bg-emerald-50/20 p-5 dark:border-emerald-950/30 dark:bg-emerald-950/5 flex items-start gap-4">
        <Rocket className="h-6 w-6 text-emerald-500 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="font-display text-sm font-bold text-emerald-950 dark:text-emerald-300">Gelişim Vizyonumuz</h4>
          <p className="text-xs text-emerald-800/90 dark:text-emerald-400/90 leading-relaxed">
            Yol haritamız statik bir taahhüt değil, gelişen topluluk ihtiyaçlarına göre şekillenen dinamik bir plandır. <strong>&quot;Feature Requests&quot;</strong> sayfasında sizin verdiğiniz oylar ve destek talepleri doğrudan bu çeyreklik planların önceliklerini etkiler. Katılımınız bizim için çok değerlidir!
          </p>
        </div>
      </div>
    </motion.div>
  );
}
