/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, FileText, Ban, AlertOctagon } from 'lucide-react';
import InfoBox from './InfoBox';

export default function TermsOfService() {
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
            <FileText className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">POLİTİKA VE SÖZLEŞMELER</span>
            <h1 className="font-display text-2xl font-bold text-gray-900 md:text-3xl dark:text-white">
              Terms of Service
            </h1>
          </div>
        </div>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Son Güncelleme: 11 Temmuz 2026 • Yürürlük Tarihi: 11 Temmuz 2026
        </p>
      </div>

      <InfoBox type="bilgi" title="Hizmet Şartları Özeti">
        Talko platformunu kullanarak, aşağıda detayları belirtilen kullanım kurallarını, topluluk standartlarımızı ve gizlilik ilkelerimizi kabul etmiş sayılırsınız. Lütfen bu metni dikkatlice okuyunuz.
      </InfoBox>

      {/* Section 1 */}
      <section className="space-y-3">
        <h3 className="font-display text-lg font-bold text-gray-900 dark:text-gray-100">
          1. Kullanım Şartları ve Kabulü
        </h3>
        <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
          Talko, kullanıcıların sesli, görüntülü ve yazılı olarak iletişim kurmalarını sağlayan modern bir sosyal iletişim platformudur. Hizmetlerimize erişerek veya bunları kullanarak, bu şartların tamamına bağlı kalmayı kabul edersiniz. Eğer bu şartları onaylamıyorsanız, lütfen Talko hizmetlerini kullanmayı sonlandırın.
        </p>
      </section>

      {/* Section 2 */}
      <section className="space-y-3">
        <h3 className="font-display text-lg font-bold text-gray-900 dark:text-gray-100">
          2. Yasak Davranışlar ve Spam Politikası
        </h3>
        <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
          Talko topluluğunun her bir üyesinin güvenliği bizim için en üst önceliktir. Platform içerisinde her türlü kötüye kullanım, rahatsız edici eylem ve kurallara aykırı davranış kesinlikle yasaktır.
        </p>

        <InfoBox type="yasak" title="Kesinlikle Yasak Olan Davranışlar">
          <ul className="list-inside list-disc space-y-1.5">
            <li><strong>Spam ve Reklam:</strong> Kullanıcıları rızaları dışında sürekli mesajlara boğmak, toplu otomatik mesaj göndermek veya ticari reklam linkleri paylaşmak.</li>
            <li><strong>Taciz ve İstismar:</strong> Kişileri tehdit etmek, aşağılamak, gizli bilgilerini ifşa etmek (doxxing) ya da rıza dışı cinsel içerikli materyal göndermek.</li>
            <li><strong>Dolandırıcılık:</strong> Kullanıcılardan maddi menfaat sağlamaya çalışmak, sahte yatırım tavsiyeleri sunmak ya da kişisel verilerini çalmayı hedefleyen oltalama (phishing) siteleri paylaşmak.</li>
          </ul>
        </InfoBox>
      </section>

      {/* Section 3 - Brand protection & Identity impersonation */}
      <section className="space-y-3">
        <h3 className="font-display text-lg font-bold text-gray-900 dark:text-gray-100">
          3. Talko Markasının Korunması ve Resmî Hesaplar
        </h3>
        <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
          Kullanıcılarımızın güvenliği için resmi görevlilerimiz ile sıradan kullanıcıların ayırt edilmesi kritik önem taşır. Talko markasını zedeleyecek ve sahte resmiyet algısı yaratacak her türlü eyleme karşı sıfır tolerans politikası uygulanmaktadır.
        </p>

        <InfoBox type="dikkat" title="Önemli Unvanların Taklit Edilmesi">
          <p className="font-semibold text-amber-900 dark:text-amber-200">
            &quot;Talko&quot;, &quot;Talko Destek&quot;, &quot;Talko Official&quot;, &quot;Talko Developer&quot;, &quot;Talko Moderatör&quot;, &quot;Talko Güvenlik&quot; ve benzeri resmî unvanlar yalnızca Talko tarafından kullanılabilir.
          </p>
          <p className="mt-2 text-xs">
            Kullanıcılar bu isimleri veya resmî Talko ekibi izlenimi oluşturacak profil adlarını, profil açıklamalarını (bio), durum mesajlarını veya profil görsellerini (logo, rozet vb.) kesinlikle kullanamazlar. Bu kuralın ihlali, hesabın uyarı yapılmaksızın kalıcı olarak yasaklanmasına sebep olur.
          </p>
        </InfoBox>
      </section>

      {/* Section 4 - Ban Policy */}
      <section className="space-y-3">
        <h3 className="font-display text-lg font-bold text-gray-900 dark:text-gray-100">
          4. Askıya Alma ve Ban Politikası
        </h3>
        <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
          Kullanım şartlarının veya topluluk kurallarının herhangi bir şekilde ihlal edilmesi durumunda, Talko Güvenlik ve Moderatör ekipleri ihlalin derecesine bağlı olarak aşağıdaki yaptırımları uygulama hakkını saklı tutar:
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-gray-100 bg-gray-50/50 p-4 dark:border-gray-800 dark:bg-gray-900/30">
            <span className="font-display text-xs font-bold text-amber-600 dark:text-amber-400">AŞAMA 1</span>
            <h4 className="mt-1 font-bold text-gray-900 dark:text-white">Yazılı Uyarı</h4>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Hafif ihlallerde kullanıcı uyarılır ve ihlale konu içerik kaldırılır.
            </p>
          </div>
          <div className="rounded-xl border border-gray-100 bg-gray-50/50 p-4 dark:border-gray-800 dark:bg-gray-900/30">
            <span className="font-display text-xs font-bold text-orange-600 dark:text-orange-400">AŞAMA 2</span>
            <h4 className="mt-1 font-bold text-gray-900 dark:text-white">Geçici Kısıtlama</h4>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Hesap 24 saat ile 30 gün arasında sesli odalara veya mesajlaşmaya kapatılır.
            </p>
          </div>
          <div className="rounded-xl border border-gray-100 bg-gray-50/50 p-4 dark:border-gray-800 dark:bg-gray-900/30">
            <span className="font-display text-xs font-bold text-red-600 dark:text-red-400">AŞAMA 3</span>
            <h4 className="mt-1 font-bold text-gray-900 dark:text-white">Kalıcı Yasaklama</h4>
            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Ciddi, tekrarlayan veya yasa dışı ihlallerde hesap tamamen ve kalıcı olarak kapatılır.
            </p>
          </div>
        </div>
      </section>

      {/* Section 5 - Security */}
      <section className="space-y-3">
        <h3 className="font-display text-lg font-bold text-gray-900 dark:text-gray-100">
          5. Sorumluluk Sınırları ve Hizmet Değişiklikleri
        </h3>
        <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
          Talko, hizmetleri &quot;olduğu gibi&quot; sunmaktadır. Platformdaki teknik aksaklıklardan, geçici kesintilerden veya kullanıcıların kendi aralarında oluşturduğu uyuşmazlıklardan kaynaklanan dolaylı zararlardan Talko sorumlu tutulamaz. Talko, bu sözleşmeyi ve şartları herhangi bir zamanda önceden bildirimde bulunarak güncelleme hakkına sahiptir.
        </p>

        <InfoBox type="guvenlik" title="Hesap Güvenliğinizi Koruyun">
          Kendi şifre güvenliğinizi sağlamak sizin sorumluluğunuzdadır. Güçlü bir şifre tercih edin, iki adımlı doğrulamayı (2FA) açın ve şifrenizi resmi unvanlara sahip olsa dahi kimseyle paylaşmayın.
        </InfoBox>
      </section>
    </motion.div>
  );
}
