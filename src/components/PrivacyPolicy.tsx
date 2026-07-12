/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Eye, Shield, Database, Trash2, KeyRound } from 'lucide-react';
import InfoBox from './InfoBox';

export default function PrivacyPolicy() {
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
            <Eye className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">GİZLİLİK VE VERİ KORUMA</span>
            <h1 className="font-display text-2xl font-bold text-gray-900 md:text-3xl dark:text-white">
              Privacy Policy
            </h1>
          </div>
        </div>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Son Güncelleme: 11 Temmuz 2026 • Yürürlük Tarihi: 11 Temmuz 2026
        </p>
      </div>

      <InfoBox type="guvenlik" title="Kişisel Verileriniz Bizimle Güvende">
        Talko olarak gizliliğinize son derece önem veriyoruz. Topladığımız tüm veriler, sizlere kesintisiz ve güvenli bir iletişim ortamı sağlamak için modern şifreleme yöntemleriyle sunucularımızda korunmaktadır.
      </InfoBox>

      {/* Section 1 - Collected Data */}
      <section className="space-y-3">
        <h3 className="font-display text-lg font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
          <Database className="h-5 w-5 text-emerald-500" />
          1. Hangi Verileri Tutuyoruz?
        </h3>
        <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
          Talko hizmetlerinden tam olarak yararlanabilmeniz için yalnızca gerekli olan asgari seviyedeki bilgileri topluyoruz:
        </p>
        <ul className="list-inside list-disc space-y-2 text-sm text-gray-600 dark:text-gray-300 pl-2">
          <li><strong>Hesap Bilgileri:</strong> Kayıt sırasında paylaştığınız e-posta adresi, telefon numarası, kullanıcı adı, şifre karması (hash) ve profil resmi.</li>
          <li><strong>Sohbet Verileri:</strong> Gönderdiğiniz anlık yazılı mesajlar, paylaştığınız görseller ve grup odalarındaki kanal geçmişi (sunucularda şifreli olarak depolanır).</li>
          <li><strong>Bağlantı ve Teknik Veriler:</strong> IP adresiniz, kullandığınız cihazın işletim sistemi, uygulama sürümü ve bağlantı kalitesini iyileştirmek için anonim performans logları.</li>
          <li><strong>Ses Verileri:</strong> Sesli odalarda konuşulan sesler <u>asla kayıt altına alınmaz</u> ve sunucularımızda saklanmaz. Ses akışı, tamamen anlık olarak iletilir.</li>
        </ul>
      </section>

      {/* Section 2 - Why Data is Collected */}
      <section className="space-y-3">
        <h3 className="font-display text-lg font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
          <Shield className="h-5 w-5 text-emerald-500" />
          2. Verileri Neden Tutuyoruz?
        </h3>
        <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
          Toplanan veriler aşağıdaki amaçlar doğrultusunda işlenmektedir:
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-gray-100 bg-gray-50/50 p-4.5 dark:border-gray-800 dark:bg-gray-900/30">
            <h4 className="font-bold text-sm text-gray-950 dark:text-white">Hizmet Sunumu ve Stabilite</h4>
            <p className="mt-1 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
              Mesajlarınızın doğru alıcılara hızlı iletilmesini sağlamak, sunucu yükünü dengelemek ve kopmaları minimize etmek.
            </p>
          </div>
          <div className="rounded-xl border border-gray-100 bg-gray-50/50 p-4.5 dark:border-gray-800 dark:bg-gray-900/30">
            <h4 className="font-bold text-sm text-gray-950 dark:text-white">Topluluk Güvenliği</h4>
            <p className="mt-1 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
              Spam, taciz ve dolandırıcılık teşebbüslerini anında engellemek, kötü niyetli yazılımlara ve siber saldırılara karşı önlem almak.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3 - Firebase Infrastructure */}
      <section className="space-y-3">
        <h3 className="font-display text-lg font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
          <KeyRound className="h-5 w-5 text-emerald-500" />
          3. Altyapı ve Firebase Kullanımı
        </h3>
        <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
          Talko altyapısında veri depolama, kullanıcı kimlik doğrulama (Authentication) ve anlık bildirimler için endüstri standardı olan <strong>Google Firebase</strong> ve <strong>Firestore</strong> servisleri kullanılmaktadır.
        </p>
        <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
          Firebase üzerindeki verileriniz, Google&apos;ın küresel güvenlik standartları ve gelişmiş şifreleme katmanları (At-Rest and In-Transit encryption) altında saklanır. Firestore veritabanımıza yetkisiz erişimleri önlemek amacıyla sıkı Güvenlik Kuralları (Security Rules) uygulanmaktadır.
        </p>
      </section>

      {/* Section 4 - Account Deletion */}
      <section className="space-y-3">
        <h3 className="font-display text-lg font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
          <Trash2 className="h-5 w-5 text-red-500" />
          4. Hesap ve Veri Silme (Yedek Alma)
        </h3>
        <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
          Kullanıcılarımızın kendi verileri üzerinde tam kontrol hakkı (KVKK ve GDPR standartlarına uygun olarak) bulunmaktadır. İstediğiniz her an Talko üzerindeki tüm verilerinizi kalıcı olarak silebilirsiniz.
        </p>

        <InfoBox type="dikkat" title="Hesap Silme İşlemi Geri Alınamaz!">
          Uygulama içi Ayarlar &gt; Hesap &gt; Hesabı Sil adımlarını takip ederek veya destek ekibimize başvurarak hesabınızı silebilirsiniz. Hesap silme talebiniz onaylandığında; profil bilgileriniz, arkadaş listeniz, tüm sohbet geçmişiniz ve yüklediğiniz tüm medya dosyaları sunucularımızdan <strong>30 gün içinde tamamen ve kalıcı olarak</strong> kazınır. Bu işlem kesinlikle geri alınamaz.
        </InfoBox>
      </section>

      {/* Section 5 - Changes */}
      <section className="space-y-3">
        <h3 className="font-display text-lg font-bold text-gray-900 dark:text-gray-100">
          5. Bu Politikada Yapılacak Değişiklikler
        </h3>
        <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
          Gizlilik ve veri güvenliği süreçlerimiz değiştikçe bu gizlilik politikasını güncelleme hakkımızı saklı tutarız. Önemli bir değişiklik yapılması durumunda, uygulama içinden veya e-posta yoluyla size bir bildirim gönderilecektir.
        </p>
      </section>
    </motion.div>
  );
}
