/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, MessageSquare, Send, CheckCircle, ShieldAlert, History, User } from 'lucide-react';
import { ContactSubmission } from '../types';
import InfoBox from './InfoBox';

export default function ContactView() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [type, setType] = useState<'Destek' | 'İş Birliği' | 'Hata Bildirimi' | 'Öneri'>('Destek');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submissions, setSubmissions] = useState<ContactSubmission[]>([]);
  const [submitted, setSubmitted] = useState(false);

  // Load submissions from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('talko_contact_submissions');
    if (saved) {
      try {
        setSubmissions(JSON.parse(saved));
      } catch (e) {
        console.error('Error loading submissions', e);
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !subject || !message) return;

    const newSubmission: ContactSubmission = {
      id: `ticket-${Date.now()}`,
      name,
      email,
      type,
      subject,
      message,
      date: new Date().toLocaleDateString('tr-TR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    const updated = [newSubmission, ...submissions];
    setSubmissions(updated);
    localStorage.setItem('talko_contact_submissions', JSON.stringify(updated));

    // Reset Form
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setSubmitted(true);

    // Fade out notification
    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  const clearHistory = () => {
    setSubmissions([]);
    localStorage.removeItem('talko_contact_submissions');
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
          <div className="rounded-lg bg-blue-50 p-2 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400">
            <Mail className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">MÜŞTERİ HİZMETLERİ & İLETİŞİM</span>
            <h1 className="font-display text-2xl font-bold text-gray-900 md:text-3xl dark:text-white">
              Contact
            </h1>
          </div>
        </div>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Destek ekibimizle anında iletişime geçin. Hata bildirin, yeni özellikler önerin veya iş birliği fırsatlarını tartışın.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Form: 7 Cols */}
        <div className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 md:p-6 shadow-xs dark:border-gray-800 dark:bg-gray-950/40">
            <h3 className="font-display text-base font-bold text-gray-950 dark:text-white mb-4">
              Destek ve Talep Formu
            </h3>

            <AnimatePresence>
              {submitted && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="mb-4 flex items-start gap-3 rounded-xl bg-emerald-50 p-4 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
                >
                  <CheckCircle className="h-5 w-5 shrink-0 text-emerald-500" />
                  <div>
                    <h5 className="font-bold text-xs">Mesajınız Başarıyla İletildi!</h5>
                    <p className="text-2xs opacity-90 mt-0.5">Destek talebiniz sisteme kaydedildi. En geç 24 saat içinde e-posta adresinize yanıt iletilecektir.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">
                    Adınız Soyadınız
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Örn: Mert Yılmaz"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl border border-gray-100 bg-gray-50/50 px-4.5 py-3 text-sm text-gray-800 outline-hidden focus:border-blue-200 focus:bg-white dark:border-gray-800 dark:bg-gray-900/40 dark:text-gray-200 dark:focus:border-blue-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">
                    E-Posta Adresiniz
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="Örn: mert@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-gray-100 bg-gray-50/50 px-4.5 py-3 text-sm text-gray-800 outline-hidden focus:border-blue-200 focus:bg-white dark:border-gray-800 dark:bg-gray-900/40 dark:text-gray-200 dark:focus:border-blue-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">
                  Başvuru Türü
                </label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {(['Destek', 'İş Birliği', 'Hata Bildirimi', 'Öneri'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setType(t)}
                      className={`rounded-xl py-2.5 text-xs font-semibold transition-all border cursor-pointer ${
                        type === t
                          ? 'border-blue-500 bg-blue-50 text-blue-600 dark:border-blue-700 dark:bg-blue-950/40 dark:text-blue-400'
                          : 'border-gray-100 bg-gray-50 text-gray-600 hover:bg-gray-100 dark:border-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">
                  Konu Başlığı
                </label>
                <input
                  type="text"
                  required
                  placeholder="Başvurunuzun başlığı"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-xl border border-gray-100 bg-gray-50/50 px-4.5 py-3 text-sm text-gray-800 outline-hidden focus:border-blue-200 focus:bg-white dark:border-gray-800 dark:bg-gray-900/40 dark:text-gray-200 dark:focus:border-blue-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1">
                  Açıklama / Mesajınız
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Yaşadığınız sorunu veya önerinizi detaylı bir şekilde açıklayın..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-xl border border-gray-100 bg-gray-50/50 px-4.5 py-3 text-sm text-gray-800 outline-hidden focus:border-blue-200 focus:bg-white dark:border-gray-800 dark:bg-gray-900/40 dark:text-gray-200 dark:focus:border-blue-900"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 text-sm font-semibold text-white shadow-xs hover:bg-blue-700 active:bg-blue-800 cursor-pointer transition-all"
              >
                <Send className="h-4 w-4" />
                Başvuruyu İlet
              </button>
            </form>
          </div>
        </div>

        {/* Right Info: 5 Cols */}
        <div className="lg:col-span-5 space-y-4">
          {/* Quick Contacts */}
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-xs dark:border-gray-800 dark:bg-gray-950/40 space-y-4">
            <h3 className="font-display text-base font-bold text-gray-950 dark:text-white">
              Doğrudan Temas Kanalları
            </h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-pink-50 p-2.5 text-pink-600 dark:bg-pink-950/30 dark:text-pink-400">
                  <Mail className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-gray-900 dark:text-white">Destek E-Postası</h5>
                  <p className="text-2xs font-mono text-gray-500 dark:text-gray-400">support@talko.app</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-purple-50 p-2.5 text-purple-600 dark:bg-purple-950/30 dark:text-purple-400">
                  <MessageSquare className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-gray-900 dark:text-white">Kurumsal Ortaklık</h5>
                  <p className="text-2xs font-mono text-gray-500 dark:text-gray-400">partner@talko.app</p>
                </div>
              </div>
            </div>
          </div>

          {/* Past submissions - Interactive Table */}
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-xs dark:border-gray-800 dark:bg-gray-950/40">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-base font-bold text-gray-950 dark:text-white flex items-center gap-2">
                <History className="h-4.5 w-4.5 text-blue-500" />
                Geçmiş Taleplerim
              </h3>
              {submissions.length > 0 && (
                <button
                  onClick={clearHistory}
                  className="text-2xs font-semibold text-red-500 hover:underline cursor-pointer"
                >
                  Temizle
                </button>
              )}
            </div>

            {submissions.length > 0 ? (
              <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1">
                {submissions.map((sub) => (
                  <div
                    key={sub.id}
                    className="rounded-xl border border-gray-50 bg-gray-50/20 p-3 dark:border-gray-900 dark:bg-gray-900/10 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-2xs">
                      <span className="font-bold text-blue-600 dark:text-blue-400">[{sub.type}]</span>
                      <span className="text-gray-400">{sub.date}</span>
                    </div>
                    <h4 className="text-xs font-bold text-gray-900 dark:text-white leading-snug">{sub.subject}</h4>
                    <p className="text-2xs text-gray-500 dark:text-gray-400 leading-relaxed italic">{sub.message}</p>
                    <div className="flex items-center gap-1.5 text-3xs font-semibold text-amber-500 bg-amber-50 dark:bg-amber-950/20 px-2 py-0.5 rounded-md w-fit">
                      <span className="h-1 w-1 bg-amber-500 rounded-full animate-ping" />
                      Yanıt Bekliyor
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-400">
                <p className="text-xs">Henüz oluşturulmuş bir destek başvurunuz bulunmuyor.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
