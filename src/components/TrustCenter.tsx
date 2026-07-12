/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Server, RefreshCw, Activity, ShieldAlert, Cpu, Radio } from 'lucide-react';
import InfoBox from './InfoBox';

export default function TrustCenter() {
  const [checking, setChecking] = useState(false);
  const [ping, setPing] = useState(38);
  const [uptime, setUptime] = useState(99.98);

  const simulateHealthCheck = () => {
    setChecking(true);
    setTimeout(() => {
      setChecking(false);
      setPing(Math.floor(Math.random() * 15) + 30); // 30 - 45 ms
      setUptime(99.98 + (Math.random() * 0.01 - 0.005)); // Slight variation around 99.98
    }, 1200);
  };

  const services = [
    { name: 'Hesap Doğrulama (Auth)', status: 'Çalışıyor', speed: '62ms', health: '100%' },
    { name: 'Mesaj İletim Servisi (Realtime)', status: 'Çalışıyor', speed: '18ms', health: '100%' },
    { name: 'Sesli Medya Sunucuları (WebRTC)', status: 'Çalışıyor', speed: '45ms', health: '99.9%' },
    { name: 'Veritabanı Servisi (Firestore)', status: 'Çalışıyor', speed: '24ms', health: '100%' },
    { name: 'Dosya Depolama (Cloud Storage)', status: 'Çalışıyor', speed: '120ms', health: '99.8%' },
    { name: 'Dosya Sıkıştırma Servisi (Media CDN)', status: 'Çalışıyor', speed: '85ms', health: '100%' },
  ];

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
            <div className="rounded-lg bg-teal-50 p-2 text-teal-600 dark:bg-teal-950/40 dark:text-teal-400">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <span className="text-xs font-semibold text-teal-600 dark:text-teal-400">GÜVEN VE ŞEFFAFLIK</span>
              <h1 className="font-display text-2xl font-bold text-gray-900 md:text-3xl dark:text-white">
                Trust Center
              </h1>
            </div>
          </div>

          <button
            onClick={simulateHealthCheck}
            disabled={checking}
            className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50 active:bg-gray-100 disabled:opacity-60 cursor-pointer dark:border-gray-800 dark:bg-gray-950 dark:text-gray-300 transition-all shadow-xs"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${checking ? 'animate-spin' : ''}`} />
            {checking ? 'Kontrol Ediliyor...' : 'Sistem Durumunu Yenile'}
          </button>
        </div>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Talko altyapısının güncel operasyonel durumu, güvenlik standartları ve hesap koruma protokolleri.
        </p>
      </div>

      {/* Grid of Telemetry */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-xs dark:border-gray-800 dark:bg-gray-950/40">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400 dark:text-gray-500">GENEL SİSTEM DURUMU</span>
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display text-2xl font-bold text-emerald-600 dark:text-emerald-400">ÇALIŞIYOR</span>
          </div>
          <p className="mt-1 text-2xs text-gray-400 dark:text-gray-500">Tüm servisler stabil durumda.</p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-xs dark:border-gray-800 dark:bg-gray-950/40">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400 dark:text-gray-500">SUNUCU TEPKİ SÜRESİ</span>
            <Radio className="h-4 w-4 text-gray-400 dark:text-gray-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="font-display text-2xl font-bold text-gray-900 dark:text-white">{ping}</span>
            <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">ms</span>
          </div>
          <p className="mt-1 text-2xs text-gray-400 dark:text-gray-500">Ortalama küresel gecikme süresi.</p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-xs dark:border-gray-800 dark:bg-gray-950/40">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400 dark:text-gray-500">AYLIK ÇALIŞMA SÜRESİ</span>
            <Activity className="h-4 w-4 text-gray-400 dark:text-gray-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="font-display text-2xl font-bold text-gray-900 dark:text-white">{uptime.toFixed(3)}</span>
            <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">%</span>
          </div>
          <p className="mt-1 text-2xs text-gray-400 dark:text-gray-500">Sözleşmeli servis taahhüdümüz (SLA).</p>
        </div>
      </div>

      {/* Services Grid */}
      <section className="space-y-3">
        <h3 className="font-display text-base font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
          <Server className="h-4.5 w-4.5 text-teal-500" />
          Bileşen Bazlı Durum Bilgisi
        </h3>
        <div className="overflow-hidden rounded-xl border border-gray-100 bg-white dark:border-gray-800 dark:bg-gray-950/20">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50/50 text-xs font-bold text-gray-400 dark:bg-gray-900/40 dark:text-gray-500 border-b border-gray-100 dark:border-gray-800">
                <th className="p-3.5">SERVIS ADI</th>
                <th className="p-3.5">DURUM</th>
                <th className="p-3.5">TEPKİ HIZI</th>
                <th className="p-3.5 text-right">UPTIME</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50 dark:divide-gray-950/50">
              {services.map((s, idx) => (
                <tr key={idx} className="hover:bg-gray-50/20 dark:hover:bg-gray-900/10">
                  <td className="p-3.5 font-medium text-gray-700 dark:text-gray-300">{s.name}</td>
                  <td className="p-3.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-2xs font-semibold text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      {s.status}
                    </span>
                  </td>
                  <td className="p-3.5 font-mono text-xs text-gray-500 dark:text-gray-400">{s.speed}</td>
                  <td className="p-3.5 text-right font-mono text-xs font-semibold text-gray-600 dark:text-gray-400">{s.health}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Security Details */}
      <div className="grid gap-6 md:grid-cols-2">
        <section className="space-y-3">
          <h3 className="font-display text-base font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <Cpu className="h-4.5 w-4.5 text-teal-500" />
            Altyapı ve Güvenlik (Security)
          </h3>
          <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
            Talko, küresel ölçekteki <strong>Google Cloud Run</strong> ve <strong>Firebase</strong> altyapısı üzerinde, yüksek erişilebilirlik ve performans odaklı mikroservis mimarisiyle çalışmaktadır.
          </p>
          <div className="space-y-2">
            <div className="flex gap-3 rounded-xl border border-gray-50 bg-gray-50/30 p-3.5 dark:border-gray-800 dark:bg-gray-900/10">
              <span className="text-teal-600 font-bold font-mono text-xs">01</span>
              <div>
                <h5 className="text-xs font-bold text-gray-900 dark:text-white">Uçtan Uca Şifreli İletim</h5>
                <p className="text-2xs text-gray-400 dark:text-gray-500">Tüm API istekleri ve gerçek zamanlı WebSockets paketleri, 256-bit TLS/SSL anahtarlarıyla şifrelenerek taşınır.</p>
              </div>
            </div>
            <div className="flex gap-3 rounded-xl border border-gray-50 bg-gray-50/30 p-3.5 dark:border-gray-800 dark:bg-gray-900/10">
              <span className="text-teal-600 font-bold font-mono text-xs">02</span>
              <div>
                <h5 className="text-xs font-bold text-gray-900 dark:text-white">DDoS ve WAF Koruması</h5>
                <p className="text-2xs text-gray-400 dark:text-gray-500">Google Cloud Armor koruması sayesinde servislerimiz DDoS ve SQL Enjeksiyonu gibi siber tehditlere karşı sürekli korunur.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="font-display text-base font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <ShieldCheck className="h-4.5 w-4.5 text-teal-500" />
            Hesap Koruması (Protection)
          </h3>
          <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
            Kullanıcılarımızın hesap güvenliğini en üst seviyede tutmak için endüstriyel standartlardaki kimlik doğrulama protokollerini entegre ettik.
          </p>
          <div className="space-y-2">
            <div className="flex gap-3 rounded-xl border border-gray-50 bg-gray-50/30 p-3.5 dark:border-gray-800 dark:bg-gray-900/10">
              <span className="text-teal-600 font-bold font-mono text-xs">03</span>
              <div>
                <h5 className="text-xs font-bold text-gray-900 dark:text-white">Güçlendirilmiş Firebase Auth</h5>
                <p className="text-2xs text-gray-400 dark:text-gray-500">Şifreleriniz, PBKDF2 veya benzeri tek yönlü hash algoritmalarıyla kırpılarak Firebase veri tabanında tutulur, asla açık metin olarak depolanmaz.</p>
              </div>
            </div>
            <div className="flex gap-3 rounded-xl border border-gray-50 bg-gray-50/30 p-3.5 dark:border-gray-800 dark:bg-gray-900/10">
              <span className="text-teal-600 font-bold font-mono text-xs">04</span>
              <div>
                <h5 className="text-xs font-bold text-gray-900 dark:text-white">Oturum Yönetimi & 2FA</h5>
                <p className="text-2xs text-gray-400 dark:text-gray-500">Şüpheli konumlardan yapılan girişlerde iki aşamalı doğrulama (SMS veya Authenticator) istenir ve tüm aktif cihaz oturumlarınızı dilediğiniz an tek tıkla sonlandırabilirsiniz.</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <InfoBox type="guvenlik" title="Güvenlik Açığı Bildirimi">
        Eğer Talko sistemlerinde veya sunucu altyapısında herhangi bir güvenlik zafiyeti (vulnerability) tespit ettiğinizi düşünüyorsanız, lütfen bunu kamuya açık paylaşmak yerine doğrudan <strong>bugbounty@talko.app</strong> veya <strong>Contact</strong> sayfası üzerinden bize iletin. Sorumlu açıklama yapan araştırmacılarımızı ödüllendirmekten memnuniyet duyarız.
      </InfoBox>
    </motion.div>
  );
}
