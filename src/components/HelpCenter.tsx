/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, Search, ChevronDown, ChevronUp, MessageCircleQuestion } from 'lucide-react';
import { FAQ_DATA } from '../data/mockData';
import InfoBox from './InfoBox';

export default function HelpCenter() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Hepsi');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const categories = ['Hepsi', 'Hesap Oluşturma', 'Şifre Sıfırlama', 'Profil Düzenleme', 'Resim Gönderme', 'Banlanan Hesap'];

  // Filter FAQs based on category and search query
  const filteredFAQs = FAQ_DATA.filter((faq) => {
    const matchesCategory = selectedCategory === 'Hepsi' || faq.category === selectedCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleAccordion = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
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
          <div className="rounded-lg bg-orange-50 p-2 text-orange-600 dark:bg-orange-950/40 dark:text-orange-400">
            <HelpCircle className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs font-semibold text-orange-600 dark:text-orange-400">YARDIM VE DESTEK</span>
            <h1 className="font-display text-2xl font-bold text-gray-900 md:text-3xl dark:text-white">
              Help Center
            </h1>
          </div>
        </div>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Aklınıza takılan tüm sorulara anında yanıt bulun. Sık sorulan soruları arayın veya kategorilere göre filtreleyin.
        </p>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="absolute top-3.5 left-4 h-5 w-5 text-gray-400 dark:text-gray-500" />
        <input
          type="text"
          placeholder="Soru veya kelime arayın... (Örn: şifre, ban, hesap)"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-2xl border border-gray-100 bg-white py-3.5 pr-4 pl-12 text-sm text-gray-800 shadow-xs outline-hidden transition-all placeholder:text-gray-400 focus:border-orange-200 focus:ring-3 focus:ring-orange-100/50 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-200 dark:focus:border-orange-900 dark:focus:ring-orange-950/30"
        />
      </div>

      {/* Category Chips Scroll */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setSelectedCategory(cat);
              setExpandedId(null);
            }}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all cursor-pointer ${
              selectedCategory === cat
                ? 'bg-orange-500 text-white shadow-xs'
                : 'bg-gray-50 text-gray-600 hover:bg-gray-100 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800/80'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* FAQ Accordion List */}
      <div className="space-y-3">
        {filteredFAQs.length > 0 ? (
          filteredFAQs.map((faq) => {
            const isExpanded = expandedId === faq.id;
            return (
              <div
                key={faq.id}
                className={`overflow-hidden rounded-2xl border transition-all duration-200 ${
                  isExpanded
                    ? 'border-orange-200 bg-orange-50/5 dark:border-orange-900/60 dark:bg-orange-950/5'
                    : 'border-gray-100 bg-white hover:border-gray-200 dark:border-gray-900 dark:bg-gray-950/40 dark:hover:border-gray-800'
                }`}
              >
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left font-display font-bold text-gray-950 cursor-pointer dark:text-white"
                >
                  <div className="flex items-center gap-3">
                    <span className="hidden sm:inline-flex rounded-md bg-gray-100/80 px-2 py-0.5 text-3xs font-medium text-gray-500 dark:bg-gray-900 dark:text-gray-400">
                      {faq.category}
                    </span>
                    <span className="text-sm md:text-base leading-snug">{faq.question}</span>
                  </div>
                  <div>
                    {isExpanded ? (
                      <ChevronUp className="h-5 w-5 shrink-0 text-orange-500" />
                    ) : (
                      <ChevronDown className="h-5 w-5 shrink-0 text-gray-400 dark:text-gray-500" />
                    )}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="border-t border-gray-100 p-5 pt-4 text-sm leading-relaxed text-gray-600 dark:border-gray-900/50 dark:text-gray-300">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-200 py-12 text-center dark:border-gray-800">
            <MessageCircleQuestion className="mx-auto h-12 w-12 text-gray-300 dark:text-gray-600" />
            <h4 className="mt-3 font-display font-bold text-gray-700 dark:text-gray-300">Aradığınız Soru Bulunamadı</h4>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Başka bir kelimeyle aramayı deneyebilir veya kategori filtrelerini sıfırlayabilirsiniz.
            </p>
          </div>
        )}
      </div>

      <InfoBox type="dikkat" title="Hesabınız Askıya mı Alındı?">
        Eğer SSS listesindeki bilgiler banlı hesabınızı açmaya yetmiyorsa veya kurallar konusunda haksızlığa uğradığınızı düşünüyorsanız lütfen doğrudan <strong>itiraz formu</strong> doldurmak üzere <strong>Contact</strong> sayfasına geçiş yapın.
      </InfoBox>
    </motion.div>
  );
}
