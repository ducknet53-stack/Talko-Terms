/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lightbulb, ThumbsUp, Plus, Search, CheckCircle, User, Award, HelpCircle } from 'lucide-react';
import { FeatureRequest } from '../types';
import { FEATURES_DATA } from '../data/mockData';
import InfoBox from './InfoBox';

export default function FeatureRequestsView() {
  const [features, setFeatures] = useState<FeatureRequest[]>([]);
  const [votedIds, setVotedIds] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [createdBy, setCreatedBy] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Load features and voted list from localStorage
  useEffect(() => {
    const savedFeatures = localStorage.getItem('talko_features_list');
    const savedVotes = localStorage.getItem('talko_voted_features_ids');

    if (savedFeatures) {
      try {
        setFeatures(JSON.parse(savedFeatures));
      } catch (e) {
        setFeatures(FEATURES_DATA);
      }
    } else {
      setFeatures(FEATURES_DATA);
      localStorage.setItem('talko_features_list', JSON.stringify(FEATURES_DATA));
    }

    if (savedVotes) {
      try {
        setVotedIds(JSON.parse(savedVotes));
      } catch (e) {}
    }
  }, []);

  const handleVote = (id: string) => {
    if (votedIds.includes(id)) {
      // Undo vote
      const updatedVotes = votedIds.filter((vId) => vId !== id);
      setVotedIds(updatedVotes);
      localStorage.setItem('talko_voted_features_ids', JSON.stringify(updatedVotes));

      const updatedFeatures = features.map((feat) => {
        if (feat.id === id) {
          return { ...feat, votes: feat.votes - 1 };
        }
        return feat;
      });
      setFeatures(updatedFeatures);
      localStorage.setItem('talko_features_list', JSON.stringify(updatedFeatures));
    } else {
      // Add vote
      const updatedVotes = [...votedIds, id];
      setVotedIds(updatedVotes);
      localStorage.setItem('talko_voted_features_ids', JSON.stringify(updatedVotes));

      const updatedFeatures = features.map((feat) => {
        if (feat.id === id) {
          return { ...feat, votes: feat.votes + 1 };
        }
        return feat;
      });
      setFeatures(updatedFeatures);
      localStorage.setItem('talko_features_list', JSON.stringify(updatedFeatures));
    }
  };

  const handleAddFeature = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !createdBy) return;

    const newFeature: FeatureRequest = {
      id: `feat-${Date.now()}`,
      title,
      description,
      status: 'Öneri',
      votes: 1, // Start with 1 vote from author
      date: new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }),
      createdBy,
    };

    const updated = [newFeature, ...features];
    setFeatures(updated);
    localStorage.setItem('talko_features_list', JSON.stringify(updated));

    // Mark as voted for self
    const updatedVotes = [...votedIds, newFeature.id];
    setVotedIds(updatedVotes);
    localStorage.setItem('talko_voted_features_ids', JSON.stringify(updatedVotes));

    // Reset Form
    setTitle('');
    setDescription('');
    setCreatedBy('');
    setSubmitted(true);
    setShowAddForm(false);

    setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Tamamlandı':
        return 'bg-emerald-50 text-emerald-600 border border-emerald-100 dark:bg-emerald-950/30 dark:text-emerald-400';
      case 'Geliştiriliyor':
        return 'bg-blue-50 text-blue-600 border border-blue-100 dark:bg-blue-950/30 dark:text-blue-400';
      case 'Planlandı':
        return 'bg-purple-50 text-purple-600 border border-purple-100 dark:bg-purple-950/30 dark:text-purple-400';
      case 'Değerlendiriliyor':
        return 'bg-amber-50 text-amber-600 border border-amber-100 dark:bg-amber-950/30 dark:text-amber-400';
      default: // Öneri
        return 'bg-gray-100 text-gray-600 border border-gray-200 dark:bg-gray-900 dark:text-gray-400 dark:border-gray-800';
    }
  };

  // Sort by votes descending
  const filteredFeatures = features
    .filter(
      (f) =>
        f.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        f.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => b.votes - a.votes);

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
            <div className="rounded-lg bg-yellow-50 p-2 text-yellow-600 dark:bg-yellow-950/40 dark:text-yellow-400">
              <Lightbulb className="h-6 w-6" />
            </div>
            <div>
              <span className="text-xs font-semibold text-yellow-600 dark:text-yellow-400">TOPLULUK GİRİŞİMLERİ</span>
              <h1 className="font-display text-2xl font-bold text-gray-900 md:text-3xl dark:text-white">
                Feature Requests
              </h1>
            </div>
          </div>

          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center gap-2 rounded-xl bg-yellow-500 px-4 py-2 text-xs font-semibold text-white hover:bg-yellow-600 active:bg-yellow-700 cursor-pointer shadow-xs transition-all"
          >
            <Plus className="h-3.5 w-3.5" />
            Öneri Gönder
          </button>
        </div>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Geliştirilmesini istediğiniz özellikleri önerin veya diğer kullanıcıların önerilerine oy vererek öne çıkmasını sağlayın.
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
            <h5 className="font-bold text-xs">Öneriniz Başarıyla Eklendi!</h5>
            <p className="text-2xs opacity-90 mt-0.5">Fikriniz listeye dahil edildi ve ilk oyunuz otomatik olarak verildi. Diğer kullanıcıların desteğini bekleyebilirsiniz!</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Add Feature Form */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            className="overflow-hidden rounded-2xl border border-yellow-200 bg-yellow-50/5 p-5 dark:border-yellow-950/40 dark:bg-yellow-950/5"
          >
            <h3 className="font-display text-sm font-bold text-gray-950 dark:text-white mb-3">Yeni Özellik Önerisi</h3>
            <form onSubmit={handleAddFeature} className="space-y-3.5">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-2xs font-semibold text-gray-500 dark:text-gray-400 mb-0.5">Öneri Başlığı</label>
                  <input
                    type="text"
                    required
                    placeholder="Örn: Hikayeler / Stories Modu"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full rounded-xl border border-gray-100 bg-white px-3.5 py-2 text-xs text-gray-800 outline-hidden focus:border-yellow-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-200"
                  />
                </div>
                <div>
                  <label className="block text-2xs font-semibold text-gray-500 dark:text-gray-400 mb-0.5">Adınız / Rumuzunuz</label>
                  <input
                    type="text"
                    required
                    placeholder="Örn: Ayşe B."
                    value={createdBy}
                    onChange={(e) => setCreatedBy(e.target.value)}
                    className="w-full rounded-xl border border-gray-100 bg-white px-3.5 py-2 text-xs text-gray-800 outline-hidden focus:border-yellow-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-200"
                  />
                </div>
              </div>

              <div>
                <label className="block text-2xs font-semibold text-gray-500 dark:text-gray-400 mb-0.5">Açıklama</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Bu özellik Talko'ya nasıl değer katacak? Nasıl çalışmasını istersiniz?"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-xl border border-gray-100 bg-white px-3.5 py-2 text-xs text-gray-800 outline-hidden focus:border-yellow-300 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-200"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="rounded-xl bg-yellow-500 px-6 py-2.5 text-xs font-semibold text-white hover:bg-yellow-600 active:bg-yellow-700 cursor-pointer transition-all"
                >
                  Gönder ve Oy Ver
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Input */}
      <div className="relative">
        <Search className="absolute top-3 w-4 h-4 left-4 text-gray-400 dark:text-gray-500" />
        <input
          type="text"
          placeholder="Öneriler arasında ara..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded-xl border border-gray-100 bg-white py-2.5 pr-4 pl-11 text-xs text-gray-800 shadow-xs outline-hidden focus:border-yellow-200 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-200"
        />
      </div>

      {/* Feature queue */}
      <div className="space-y-4">
        {filteredFeatures.length > 0 ? (
          filteredFeatures.map((feat) => {
            const hasVoted = votedIds.includes(feat.id);
            return (
              <div
                key={feat.id}
                className="rounded-2xl border border-gray-100 bg-white p-5 shadow-xs dark:border-gray-800 dark:bg-gray-950/40 flex items-start gap-4.5"
              >
                {/* Voting Widget */}
                <button
                  onClick={() => handleVote(feat.id)}
                  className={`flex flex-col items-center justify-center shrink-0 w-12 h-14 rounded-xl border cursor-pointer transition-all ${
                    hasVoted
                      ? 'border-yellow-400 bg-yellow-50 text-yellow-600 dark:border-yellow-800/80 dark:bg-yellow-950/30 dark:text-yellow-400'
                      : 'border-gray-100 bg-gray-50 text-gray-500 hover:bg-gray-100/80 dark:border-gray-800 dark:bg-gray-900/60 dark:text-gray-400 dark:hover:bg-gray-800/60'
                  }`}
                >
                  <ThumbsUp className={`h-4 w-4 ${hasVoted ? 'fill-current' : ''}`} />
                  <span className="font-display text-xs font-bold mt-1.5">{feat.votes}</span>
                </button>

                <div className="flex-1 space-y-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`rounded-md px-1.5 py-0.5 text-4xs font-bold tracking-wider uppercase ${getStatusStyle(feat.status)}`}>
                      {feat.status}
                    </span>
                    <span className="text-3xs text-gray-400 dark:text-gray-500 flex items-center gap-1">
                      <User className="h-3 w-3" />
                      {feat.createdBy}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-gray-950 dark:text-white leading-snug">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              </div>
            );
          })
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-200 py-12 text-center dark:border-gray-800">
            <HelpCircle className="mx-auto h-12 w-12 text-gray-300 dark:text-gray-600" />
            <h4 className="mt-3 font-display font-bold text-gray-700 dark:text-gray-300">Öneri Bulunamadı</h4>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Aradığınız kriterlere uygun özellik fikri bulunmamaktadır. İlk öneriyi siz yazın!
            </p>
          </div>
        )}
      </div>

      <InfoBox type="guvenlik" title="Geliştirme Önceliği">
        <div className="flex items-center gap-2 mb-1">
          <Award className="h-4 w-4 text-emerald-500" />
          <span className="font-bold text-emerald-800 dark:text-emerald-300">En Çok Oy Alan Öneriler Doğrudan Yol Haritasına Eklenir!</span>
        </div>
        <p className="text-xs">
          Topluluktan gelen ve 300 oyu aşan özellik önerileri, geliştirici ekibimiz tarafından teknik fizibilite incelemesine sokulur ve uygun bulunursa bir sonraki çeyreğin resmi Yol Haritasına (Roadmap) dahil edilir.
        </p>
      </InfoBox>
    </motion.div>
  );
}
