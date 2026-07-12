/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Megaphone, Calendar, User, ArrowUpRight } from 'lucide-react';
import { ANNOUNCEMENTS_DATA } from '../data/mockData';

export default function AnnouncementsView() {
  const getTagStyle = (tag: string) => {
    switch (tag) {
      case 'Önemli':
        return 'bg-red-50 text-red-600 border border-red-100 dark:bg-red-950/30 dark:text-red-400 dark:border-red-900/40';
      case 'Güncelleme':
        return 'bg-blue-50 text-blue-600 border border-blue-100 dark:bg-blue-950/30 dark:text-blue-400 dark:border-blue-900/40';
      default:
        return 'bg-amber-50 text-amber-600 border border-amber-100 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-900/40';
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
          <div className="rounded-lg bg-pink-50 p-2 text-pink-600 dark:bg-pink-950/40 dark:text-pink-400">
            <Megaphone className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs font-semibold text-pink-600 dark:text-pink-400">HABERLER VE DUYURULAR</span>
            <h1 className="font-display text-2xl font-bold text-gray-900 md:text-3xl dark:text-white">
              Announcements
            </h1>
          </div>
        </div>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Talko geliştirici ve destek ekibi tarafından yayınlanan en güncel resmi haberler, bilgilendirmeler ve etkinlik duyuruları.
        </p>
      </div>

      <div className="space-y-5">
        {ANNOUNCEMENTS_DATA.map((ann, index) => (
          <motion.article
            key={ann.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: index * 0.1 }}
            className="group relative rounded-2xl border border-gray-100 bg-white p-6 shadow-xs transition-all hover:border-pink-100 hover:shadow-md dark:border-gray-900 dark:bg-gray-950/40 dark:hover:border-pink-900/30"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className={`rounded-full px-3 py-1 text-3xs font-bold tracking-wider uppercase ${getTagStyle(ann.tag)}`}>
                {ann.tag}
              </span>
              <div className="flex items-center gap-4 text-xs text-gray-400 dark:text-gray-500">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {ann.date}
                </span>
                <span className="flex items-center gap-1">
                  <User className="h-3.5 w-3.5" />
                  {ann.author}
                </span>
              </div>
            </div>

            <h3 className="mt-4 font-display text-lg font-bold text-gray-950 group-hover:text-pink-600 dark:text-white dark:group-hover:text-pink-400 transition-colors">
              {ann.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
              {ann.content}
            </p>

            <div className="mt-5 flex items-center justify-end border-t border-gray-50 pt-4 dark:border-gray-900/50">
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-pink-600 group-hover:underline dark:text-pink-400">
                Resmi Duyuruyu İncele
                <ArrowUpRight className="h-3 w-3" />
              </span>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.div>
  );
}
