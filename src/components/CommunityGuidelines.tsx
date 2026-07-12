/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Users, Heart, MessageSquareX, Megaphone, HandMetal, ShieldAlert } from 'lucide-react';
import InfoBox from './InfoBox';

export default function CommunityGuidelines() {
  const guidelines = [
    {
      icon: Heart,
      title: 'Saygılı İletişim',
      color: 'text-rose-500',
      bgColor: 'bg-rose-50 dark:bg-rose-950/20',
      desc: 'Her türlü konuşma, yazışma ve etkileşimde nezaket kurallarına uyun. Farklı düşüncelere, kültürlere ve yaşam tarzlarına saygı gösterin. Kişileri küçümseyici, rencide edici veya kişisel saldırı niteliğindeki kelimelerden kaçının.',
    },
    {
      icon: MessageSquareX,
      title: 'Spam Yasağı',
      color: 'text-amber-500',
      bgColor: 'bg-amber-50 dark:bg-amber-950/20',
      desc: 'Aynı mesajları tekrar tekrar göndererek sohbet akışını bozmak, botlar aracılığıyla otomatik içerik yaymak ve kanalları kirletmek yasaktır. Sohbetlerin doğal ve samimi kalmasını sağlıyoruz.',
    },
    {
      icon: Megaphone,
      title: 'Reklam Yasağı',
      color: 'text-purple-500',
      bgColor: 'bg-purple-50 dark:bg-purple-950/20',
      desc: 'Moderatörlerden veya kanal yöneticilerinden onay almadan başka platformların, uygulamaların, ticari ürünlerin, Discord sunucularının veya sosyal medya hesaplarının reklamını/tanıtımını yapmak yasaktır.',
    },
    {
      icon: ShieldAlert,
      title: 'Nefret Söylemi Yasağı',
      color: 'text-red-500',
      bgColor: 'bg-red-50 dark:bg-red-950/20',
      desc: 'Irk, din, dil, cinsiyet, cinsel yönelim, fiziksel engel veya mezhep üzerinden ayrımcılık yapmak, nefret uyandıracak söylemlerde bulunmak ve toplulukları birbirine kışkırtmak kesinlikle tolere edilmez.',
    },
    {
      icon: HandMetal,
      title: 'Dolandırıcılık ve Güvenliği Tehdit',
      color: 'text-blue-500',
      bgColor: 'bg-blue-50 dark:bg-blue-950/20',
      desc: 'Hediye/çekiliş vaadiyle şifre avcılığı yapmak, başkalarının hesaplarını ele geçirmeye çalışmak, yasa dışı bahis/kumar sitelerine yönlendirme yapmak veya zararlı yazılım dağıtmak yasaktır.',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div className="border-b border-gray-100 pb-5 dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400">
            <Users className="h-6 w-6" />
          </div>
          <div>
            <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">TOPLULUK VE KURALLAR</span>
            <h1 className="font-display text-2xl font-bold text-gray-900 md:text-3xl dark:text-white">
              Community Guidelines
            </h1>
          </div>
        </div>
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Amacımız: Herkes için güvenli, dostane, kapsayıcı ve eğlenceli bir sosyal alan inşa etmek.
        </p>
      </div>

      <InfoBox type="bilgi" title="Biz Bir Aileyiz">
        Talko topluluğuna katılarak, yalnızca kendi deneyiminizi değil diğer tüm üyelerin de deneyimini etkilersiniz. Bu kurallar, herkesin kendisini rahat ve güvende hissetmesini sağlamak amacıyla oluşturulmuştur.
      </InfoBox>

      <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2">
        {guidelines.map((g, index) => {
          const Icon = g.icon;
          return (
            <motion.div
              key={index}
              whileHover={{ y: -3, scale: 1.01 }}
              className="flex gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-xs transition-shadow hover:shadow-md dark:border-gray-800 dark:bg-gray-950/40"
            >
              <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${g.bgColor} ${g.color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h4 className="font-display font-bold text-gray-900 dark:text-white">
                  {g.title}
                </h4>
                <p className="text-xs leading-relaxed text-gray-500 dark:text-gray-400">
                  {g.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <InfoBox type="yasak" title="Kurallara Uymamanın Cezası Nedir?">
        Topluluk kurallarımızın kasıtlı veya mükerrer olarak çiğnenmesi halinde, moderasyon ekibimiz hesaba geçici susturma (mute), kanallardan uzaklaştırma veya kalıcı hesap yasaklaması (ban) cezası uygulama yetkisine sahiptir. Lütfen kurallara aykırı davranışları bildirmek için sohbetlerdeki &quot;Rapor Et&quot; butonunu kullanın ya da &quot;Contact&quot; kısmından bizimle iletişime geçin.
      </InfoBox>
    </motion.div>
  );
}
