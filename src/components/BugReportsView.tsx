/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bug, AlertTriangle, CheckCircle, Clock, Plus, HelpCircle, User } from 'lucide-react';
import { BugReport } from '../types';
import { BUGS_DATA } from '../data/mockData';
import InfoBox from './InfoBox';

export default function BugReportsView() {
  const [bugs, setBugs] = useState<BugReport[]>([]);
  const [filter, setFilter] = useState<string>('Hepsi');
  const [showAddForm, setShowAddForm] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [severity, setSeverity] = useState<'Düşük' | 'Orta' | 'Yüksek' | 'Kritik'>('Orta');
  const [reportedBy, setReportedBy] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Load from localStorage or initialize
  useEffect(() => {
    const saved = localStorage.getItem('talko_bugs_list');
    if (saved) {
      try {
        setBugs(JSON.parse(saved));
      } catch (e) {
        setBugs(BUGS_DATA);
      }
    } else {
      setBugs(BUGS_DATA);
      localStorage.setItem('talko_bugs_list', JSON.stringify(BUGS_DATA));
    }
  }, []);

  const handleAddBug = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !reportedBy) return;

    const newBug: BugReport = {
      id: `bug-${Date.now()}`,
      title,
      description,
      status: 'Açık',
      severity,
      date: new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }),
      reportedBy,
    };

    const updated = [newBug, ...bugs];
    setBugs(updated);
    localStorage.setItem('talko_bugs_list', JSON.stringify(updated));

    // Reset Form
    setTitle('');
    setDescription('');
    setSeverity('Orta');
    setReportedBy('');
    setSubmitted(true);
    setShowAddForm(false);

    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Düzeltildi':
        return 'bg-emerald-50 text-emerald-600 border border-emerald-100 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-900/30';
      case 'İnceleniyor':
        return 'bg-amber-50 text-amber-600 border border-amber-100 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-900/30';
      case 'Reddedildi':
        return 'bg-gray-100 text-gray-500 border border-gray-200 dark:bg-gray-900 dark:text-gray-400 dark:border-gray-800';
      default: // Açık
        return 'bg-rose-50 text-rose-600 border border-rose-100 dark:bg-rose-950/30 dark:text-rose-400 dark:border-rose-900/30';
    }
  };

  const getSeverityStyle = (sev: string) => {
    switch (sev) {
      case 'Kritik':
        return 'text-red-600 bg-red-100/50 dark:text-red-400 dark:bg-red-950/40';
      case 'Yüksek':
        return 'text-orange-600 bg-orange-100/50 dark:text-orange-400 dark:bg-orange-950/40';
      case 'Orta':
        return 'text-amber-600 bg-amber-100/50 dark:text-amber-400 dark:bg-amber-950/40';
      default: // Düşük
        return 'text-blue-600 bg-blue-100/50 dark:text-blue-400 dark:bg-blue-950/40';
    }
  };

  const filteredBugs = bugs.filter((b) => {
    if (filter === 'Hepsi') return true;
    return b.status === filter;
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div className="border-b border-gray-100 pb-5 dark:border-gray-800">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-rose-50 p-2 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400">
              <Bug className="h-6 w-6" />
            </div>
            <div>
              <span className="text-xs font-semibold text-rose-600 dark:text-rose-400">HATA TAKİP SİSTEMİ</span>
              <h1 className="font-display text-2xl font-bold text-gray-900 md:text-3xl dark:text-white">
                Bug Reports
              </h1>
            </div>
          </div>

          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-700 active:bg-rose-800 cursor-pointer shadow-xs transition-all"
          >
            <Plus className="h-3.5 w-3.5" />
            Hata Bildir
          </button>
        </div>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Uygulamada karşılaştığınız hataların durumunu inceleyin veya yeni bir hata bildirerek iyileştirmemize yardımcı olun.
        </p>
      </div>

      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="rounded-xl bg-emerald-50 p-4 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
          >
            <h5 className="font-bold text-xs">Hata Başarıyla Bildirildi!</h5>
            <p className="text-2xs opacity-90 mt-0.5">Ekibimiz bildirdiğiniz hatayı detaylıca inceleyecektir. Teşekkür ederiz.</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Bug Form */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            className="overflow-hidden rounded-2xl border border-rose-100 bg-rose-50/5 p-5 dark:border-rose-950/40 dark:bg-rose-950/5"
          >
            <h3 className="font-display text-sm font-bold text-gray-950 dark:text-white mb-3">Yeni Hata Bildirimi</h3>
            <form onSubmit={handleAddBug} className="space-y-3.5">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-2xs font-semibold text-gray-500 dark:text-gray-400 mb-0.5">Hata Başlığı</label>
                  <input
                    type="text"
                    required
                    placeholder="Kısa ve açıklayıcı bir başlık"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full rounded-xl border border-gray-100 bg-white px-3.5 py-2 text-xs text-gray-800 outline-hidden focus:border-rose-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-200"
                  />
                </div>
                <div>
                  <label className="block text-2xs font-semibold text-gray-500 dark:text-gray-400 mb-0.5">Adınız / Rumuzunuz</label>
                  <input
                    type="text"
                    required
                    placeholder="Örn: Yusuf K."
                    value={reportedBy}
                    onChange={(e) => setReportedBy(e.target.value)}
                    className="w-full rounded-xl border border-gray-100 bg-white px-3.5 py-2 text-xs text-gray-800 outline-hidden focus:border-rose-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-200"
                  />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-2xs font-semibold text-gray-500 dark:text-gray-400 mb-0.5">Kritiklik Seviyesi</label>
                  <select
                    value={severity}
                    onChange={(e) => setSeverity(e.target.value as any)}
                    className="w-full rounded-xl border border-gray-100 bg-white px-3.5 py-2 text-xs text-gray-800 outline-hidden focus:border-rose-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-200"
                  >
                    <option value="Düşük">Düşük (Arayüz kozmetik hataları)</option>
                    <option value="Orta">Orta (Küçük aksaklıklar)</option>
                    <option value="Yüksek">Yüksek (İşlevsel bozukluklar)</option>
                    <option value="Kritik">Kritik (Uygulama çökmesi / Veri kaybı)</option>
                  </select>
                </div>
                <div className="flex items-end">
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-rose-600 py-2.5 text-xs font-semibold text-white hover:bg-rose-700 active:bg-rose-800 cursor-pointer transition-all"
                  >
                    Gönder ve Listeye Ekle
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-2xs font-semibold text-gray-500 dark:text-gray-400 mb-0.5">Hata Açıklaması ve Adımları</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Hata nasıl gerçekleşiyor? Hangi adımları izlediniz?"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-xl border border-gray-100 bg-white px-3.5 py-2 text-xs text-gray-800 outline-hidden focus:border-rose-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-200"
                />
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filter Tabs */}
      <div className="flex gap-1.5 border-b border-gray-50 pb-2 dark:border-gray-900/50 overflow-x-auto scrollbar-none">
        {['Hepsi', 'Açık', 'İnceleniyor', 'Düzeltildi'].map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
              filter === s
                ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400'
                : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-900'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Bugs list */}
      <div className="space-y-4">
        {filteredBugs.length > 0 ? (
          filteredBugs.map((bug) => (
            <div
              key={bug.id}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-xs dark:border-gray-800 dark:bg-gray-950/40 flex flex-col md:flex-row md:items-start justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`rounded-full px-2 py-0.5 text-3xs font-bold tracking-wider uppercase ${getStatusStyle(bug.status)}`}>
                    {bug.status}
                  </span>
                  <span className={`rounded-md px-1.5 py-0.5 text-4xs font-bold uppercase ${getSeverityStyle(bug.severity)}`}>
                    {bug.severity} Derece
                  </span>
                  <span className="text-3xs text-gray-400 dark:text-gray-500 flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {bug.date}
                  </span>
                </div>

                <h3 className="font-display font-bold text-gray-950 dark:text-white leading-snug">
                  {bug.title}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                  {bug.description}
                </p>
              </div>

              <div className="shrink-0 flex items-center gap-1 text-4xs text-gray-400 dark:text-gray-500 bg-gray-50 dark:bg-gray-900/40 px-2 py-1 rounded-lg w-fit">
                <User className="h-3 w-3" />
                {bug.reportedBy} tarafından bildirildi
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-200 py-12 text-center dark:border-gray-800">
            <CheckCircle className="mx-auto h-12 w-12 text-gray-300 dark:text-gray-600" />
            <h4 className="mt-3 font-display font-bold text-gray-700 dark:text-gray-300">Temiz Rapor!</h4>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Bu filtre grubunda kayıtlı hata bulunmuyor.
            </p>
          </div>
        )}
      </div>

      <InfoBox type="bilgi" title="Hata Çözüm Hızımız">
        Talko olarak bildirilen tüm yüksek ve kritik öncelikli hataları ortalama 48 saat içinde düzeltip yeni yamalar (hotfix) halinde mobil uygulama mağazalarımıza gönderiyoruz. Destekleriniz için teşekkür ederiz!
      </InfoBox>
    </motion.div>
  );
}
