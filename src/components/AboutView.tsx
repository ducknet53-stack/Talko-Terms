/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Target, Compass, HeartHandshake } from 'lucide-react';
import InfoBox from './InfoBox';

export default function AboutView() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div className="border-b border-gray-100 pb-5 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-sky-50 p-2 text-sky-600 dark:bg-sky-950/40 dark:text-sky-400">
            <Sparkles className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs font-semibold text-sky-600 dark:text-sky-400">VİZYONUMUZ & HİKAYEMİZ</span>
            <h1 className="font-display text-2xl font-bold text-gray-900 md:text-3xl dark:text-white">
              About Talko
            </h1>
          </div>
        </div>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Talko nedir? Neden buradayız? İnsanların iletişim kurma biçimini nasıl yeniden şekillendirmek istiyoruz?
        </p>
      </div>

      <InfoBox type="bilgi" title="Talko'nun Doğuşu">
        Talko, günümüzün karmaşık, veri odaklı ve reklam bombardımanına tutulmuş sosyal medya uygulamalarından sıkılan bir grup vizyoner geliştirici tarafından kuruldu. Amacımız; kullanıcılarımızın verilerini satmadan, tamamen sade, kesintisiz, gürültüsüz ve samimi bir sesli/yazılı sohbet evreni yaratmaktır.
      </InfoBox>

      {/* Grid of Purpose, Vision, Goals */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Purpose */}
        <motion.div
          whileHover={{ y: -4 }}
          className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xs dark:border-gray-800 dark:bg-gray-950/40"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-950/30 dark:text-sky-400">
            <Compass className="h-5 w-5" />
          </div>
          <h3 className="mt-4 font-display text-base font-bold text-gray-950 dark:text-white">
            Talko&apos;nun Amacı
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
            İnsanları coğrafi sınırlardan bağımsız olarak sesin ve yazının saf gücüyle bir araya getirmek. Kullanıcılara saniyeler içinde bağlanabilecekleri, kendi kurallarını koyabilecekleri özgür sunucular ve özel odalar sağlamak.
          </p>
        </motion.div>

        {/* Vision */}
        <motion.div
          whileHover={{ y: -4 }}
          className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xs dark:border-gray-800 dark:bg-gray-950/40"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600 dark:bg-violet-950/30 dark:text-violet-400">
            <Sparkles className="h-5 w-5" />
          </div>
          <h3 className="mt-4 font-display text-base font-bold text-gray-950 dark:text-white">
            Vizyonumuz
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
            Dünyanın en çok tercih edilen, güvenlik ve gizlilik odaklı, tamamen bağımsız ve topluluk tarafından desteklenen yeni nesil &quot;sosyal iletişim habitatı&quot; haline gelmek. Reklamsız ve saygılı iletişimin mümkün olduğunu tüm dünyaya kanıtlamak.
          </p>
        </motion.div>

        {/* Goals */}
        <motion.div
          whileHover={{ y: -4 }}
          className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xs dark:border-gray-800 dark:bg-gray-950/40"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600 dark:bg-teal-950/30 dark:text-teal-400">
            <Target className="h-5 w-5" />
          </div>
          <h3 className="mt-4 font-display text-base font-bold text-gray-950 dark:text-white">
            Hedeflerimiz
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
            İlk yıl içinde 1 Milyon aktif kullanıcı barajını aşmak, sesli gecikmeyi 15 milisaniyenin altına indirerek pürüzsüz bir oyun ve toplantı performansı sunmak ve tamamen açık kaynak kodlu güvenli API kütüphanemizi tamamlamak.
          </p>
        </motion.div>
      </div>

      {/* Community value statement */}
      <section className="rounded-2xl border border-gray-100 bg-gray-50/50 p-6 dark:border-gray-800 dark:bg-gray-900/10 space-y-4">
        <h4 className="font-display font-bold text-gray-950 dark:text-white flex items-center gap-2">
          <HeartHandshake className="h-5 w-5 text-sky-500" />
          Neden Farklıyız?
        </h4>
        <div className="grid gap-4 sm:grid-cols-2 text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
          <p>
            <strong>Veri Ticaretine Hayır:</strong> Çoğu sosyal ağ, sizin sohbetlerinizi analiz ederek reklam satmayı hedefler. Talko&apos;da ise kullanıcı verileri ticari meta olarak kullanılmaz. Biz gelirlerimizi reklamlarla değil, tamamen opsiyonel premium kozmetik üyelikler (Talko Plus) ve sunucu destek paketleri ile sağlıyoruz.
          </p>
          <p>
            <strong>Bağımsız Altyapı:</strong> Küresel ölçekte en güvenilir veri merkezlerinde koordine edilen sunucularımız sayesinde verileriniz hiçbir üçüncü şahıs veya denetim dışı kurumla paylaşılmaz. Gizliliğinizi ve ifade özgürlüğünüzü her şeyin üstünde tutuyoruz.
          </p>
        </div>
      </section>
    </motion.div>
  );
}
