/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Scale, Landmark, FileCheck, ShieldCheck, Mail } from 'lucide-react';
import InfoBox from './InfoBox';

export default function LegalView() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div className="border-b border-gray-100 pb-5 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-gray-100 p-2 text-gray-700 dark:bg-gray-800 dark:text-gray-300">
            <Scale className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 font-display">YASAL PROSEDÜRLER</span>
            <h1 className="font-display text-2xl font-bold text-gray-900 md:text-3xl dark:text-white">
              Legal
            </h1>
          </div>
        </div>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Talko V1 platformunun yasal statüsü, kurumsal kimlik bilgileri, lisanslar ve resmi bildirim kanalları.
        </p>
      </div>

      <InfoBox type="bilgi" title="Yasal Sorumluluk Reddi (Disclaimer)">
        Bu Bilgilendirme ve Politika Merkezi, Talko V1 platformu kullanıcılarını hakları ve sorumlulukları konusunda aydınlatmak amacıyla hazırlanmıştır. Burada sunulan bilgiler hukuki tavsiye niteliğinde değildir.
      </InfoBox>

      {/* Grid of Legal Information */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Company Registration details */}
        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-xs dark:border-gray-800 dark:bg-gray-950/40 space-y-4">
          <h3 className="font-display text-base font-bold text-gray-950 dark:text-white flex items-center gap-2">
            <Landmark className="h-4.5 w-4.5 text-gray-500" />
            Kurumsal Bilgiler
          </h3>
          <div className="space-y-2.5 text-xs text-gray-600 dark:text-gray-300">
            <div className="flex justify-between border-b border-gray-50 pb-1.5 dark:border-gray-900/50">
              <span className="font-semibold text-gray-400">Unvan:</span>
              <span className="text-right">Talko İletişim Teknolojileri A.Ş.</span>
            </div>
            <div className="flex justify-between border-b border-gray-50 pb-1.5 dark:border-gray-900/50">
              <span className="font-semibold text-gray-400">Adres:</span>
              <span className="text-right">Maslak Mah. Büyükdere Cad. No:123, Sarıyer / İstanbul</span>
            </div>
            <div className="flex justify-between border-b border-gray-50 pb-1.5 dark:border-gray-900/50">
              <span className="font-semibold text-gray-400">Vergi Dairesi & No:</span>
              <span className="text-right">Maslak V.D. - 8290384729</span>
            </div>
            <div className="flex justify-between border-b border-gray-50 pb-1.5 dark:border-gray-900/50">
              <span className="font-semibold text-gray-400">Ticaret Sicil No:</span>
              <span className="text-right">İST-293847</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-gray-400">MERSİS No:</span>
              <span className="text-right">0829038472900001</span>
            </div>
          </div>
        </section>

        {/* Legal Contacts & Inquiries */}
        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-xs dark:border-gray-800 dark:bg-gray-950/40 space-y-4">
          <h3 className="font-display text-base font-bold text-gray-950 dark:text-white flex items-center gap-2">
            <Mail className="h-4.5 w-4.5 text-gray-500" />
            Resmi Bildirimler
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">
            Telif hakkı ihlalleri (DMCA), resmi adli makamların bilgi talepleri veya diğer yasal tebligatlar için aşağıdaki kurumsal iletişim kanallarını kullanabilirsiniz:
          </p>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-gray-50 p-2 text-gray-600 dark:bg-gray-900 dark:text-gray-400">
                <Mail className="h-4 w-4" />
              </div>
              <div>
                <h5 className="text-xs font-bold text-gray-900 dark:text-white">Yasal İşler E-Postası</h5>
                <p className="text-2xs font-mono text-gray-500 dark:text-gray-400">legal@talko.app</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-gray-50 p-2 text-gray-600 dark:bg-gray-900 dark:text-gray-400">
                <Scale className="h-4 w-4" />
              </div>
              <div>
                <h5 className="text-xs font-bold text-gray-900 dark:text-white">Kayıtlı Elektronik Posta (KEP)</h5>
                <p className="text-2xs font-mono text-gray-500 dark:text-gray-400">talko@hs03.kep.tr</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* KVKK / GDPR notice */}
      <section className="space-y-3">
        <h3 className="font-display text-base font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
          <FileCheck className="h-4.5 w-4.5 text-gray-500" />
          Kişisel Verilerin Korunması Kanunu (KVKK) Açıklaması
        </h3>
        <p className="text-xs leading-relaxed text-gray-600 dark:text-gray-300">
          Talko İletişim Teknolojileri A.Ş., 6698 Sayılı Kişisel Verilerin Korunması Kanunu uyarınca veri sorumlusu sıfatına sahiptir. Platformumuzda gerçekleştirilen veri işleme faaliyetleri hakkında detaylı bilgiye, haklarınıza ve başvuru yöntemlerine <strong>Privacy Policy</strong> sayfamızdan ya da şirketimize ileteceğiniz yazılı dilekçe ile ulaşabilirsiniz.
        </p>
      </section>

      {/* Trademark statement */}
      <section className="space-y-3">
        <h3 className="font-display text-base font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
          <ShieldCheck className="h-4.5 w-4.5 text-gray-500" />
          Fikri ve Sınai Mülkiyet Hakları
        </h3>
        <p className="text-xs leading-relaxed text-gray-600 dark:text-gray-300">
          &quot;Talko&quot; kelime markası, logoları, arayüz tasarımları, ses işleme algoritmaları ve tüm uygulama kod kütüphanesi tescilli fikri mülkiyetimizdir. Şirketimizin yazılı izni olmaksızın kaynak kodlarımızın kopyalanması, tersine mühendislik yapılması, Talko markasının ticari amaçlarla izinsiz kullanılması kesinlikle yasaktır ve hukuki takibata tabidir.
        </p>
      </section>
    </motion.div>
  );
}
