/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { History, CheckCircle2, ChevronRight, Sparkles, AlertCircle } from 'lucide-react';
import { CHANGELOG_DATA } from '../data/mockData';

export default function ChangelogView() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div className="border-b border-gray-100 pb-5 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400">
            <History className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 font-display">SÜRÜM GEÇMİŞİ</span>
            <h1 className="font-display text-2xl font-bold text-gray-900 md:text-3xl dark:text-white">
              Changelog
            </h1>
          </div>
        </div>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Talko V1&apos;in her güncellemesinde yapılan iyileştirmeler, eklenen yeni özellikler ve giderilen hatalar.
        </p>
      </div>

      {/* Changelog Timeline */}
      <div className="relative border-l border-gray-100 pl-6 ml-4 dark:border-gray-800 space-y-10">
        {CHANGELOG_DATA.map((item, index) => (
          <div key={item.id} className="relative">
            {/* Timeline bullet */}
            <div className="absolute -left-[31px] top-1.5 flex h-4.5 w-4.5 items-center justify-center rounded-full border border-white bg-indigo-600 shadow-xs dark:border-gray-950">
              <div className="h-1.5 w-1.5 rounded-full bg-white" />
            </div>

            <div className="space-y-3">
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="font-mono text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md dark:bg-indigo-950/40 dark:text-indigo-400">
                  {item.version}
                </span>
                <span className="text-xs text-gray-400 dark:text-gray-500">
                  {item.date}
                </span>
              </div>

              <h3 className="font-display text-lg font-bold text-gray-950 dark:text-white leading-snug">
                {item.title}
              </h3>

              {/* Categorized modifications */}
              <div className="space-y-4 mt-3">
                {/* ADDED */}
                {item.changes.added && item.changes.added.length > 0 && (
                  <div className="space-y-1.5">
                    <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-4xs font-bold tracking-wider uppercase text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400">
                      <Sparkles className="h-2.5 w-2.5" />
                      YENİ EKLENDİ
                    </span>
                    <ul className="list-inside list-disc pl-2 space-y-1 text-xs text-gray-600 dark:text-gray-300">
                      {item.changes.added.map((add, i) => (
                        <li key={i}>{add}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* CHANGED */}
                {item.changes.changed && item.changes.changed.length > 0 && (
                  <div className="space-y-1.5">
                    <span className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-2 py-0.5 text-4xs font-bold tracking-wider uppercase text-blue-600 dark:bg-blue-950/40 dark:text-blue-400">
                      <CheckCircle2 className="h-2.5 w-2.5" />
                      GÜNCELLEMELER
                    </span>
                    <ul className="list-inside list-disc pl-2 space-y-1 text-xs text-gray-600 dark:text-gray-300">
                      {item.changes.changed.map((chg, i) => (
                        <li key={i}>{chg}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* FIXED */}
                {item.changes.fixed && item.changes.fixed.length > 0 && (
                  <div className="space-y-1.5">
                    <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 text-4xs font-bold tracking-wider uppercase text-amber-600 dark:bg-amber-950/40 dark:text-amber-400">
                      <AlertCircle className="h-2.5 w-2.5" />
                      HATA DÜZELTMELERİ
                    </span>
                    <ul className="list-inside list-disc pl-2 space-y-1 text-xs text-gray-600 dark:text-gray-300">
                      {item.changes.fixed.map((fix, i) => (
                        <li key={i}>{fix}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
