/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  FAQItem,
  Announcement,
  BugReport,
  FeatureRequest,
  ChangelogItem,
  RoadmapItem
} from '../types';

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Hesap Oluşturma',
    question: 'Talko\'da nasıl hesap oluşturabilirim?',
    answer: 'Talko mobil uygulamasını indirdikten sonra, giriş ekranında bulunan "Kayıt Ol" seçeneğine tıklayarak e-posta adresiniz, telefon numaranız veya sosyal medya hesaplarınızla saniyeler içinde yeni bir Talko hesabı oluşturabilirsiniz. Kayıt işlemi bittikten sonra e-postanıza gelecek olan doğrulama linkine tıklamayı unutmayın.'
  },
  {
    id: 'faq-2',
    category: 'Şifre Sıfırlama',
    question: 'Şifremi unuttum, nasıl sıfırlayabilirim?',
    answer: 'Uygulama giriş ekranında bulunan "Şifremi Unuttum" linkine tıklayarak kayıtlı e-posta adresinizi giriniz. E-posta adresinize gönderilecek özel sıfırlama bağlantısını takip ederek yeni şifrenizi kolayca ve güvenle belirleyebilirsiniz.'
  },
  {
    id: 'faq-3',
    category: 'Profil Düzenleme',
    question: 'Profil bilgilerimi ve kullanıcı adımı nasıl güncellerim?',
    answer: 'Uygulama içerisinden Ayarlar > Profil sayfasını ziyaret ederek profil resminizi, durum mesajınızı, kullanıcı adınızı (username) ve diğer kişisel bilgilerinizi değiştirebilirsiniz. Kullanıcı adı değişiklikleri yılda en fazla 3 kez gerçekleştirilebilmektedir.'
  },
  {
    id: 'faq-4',
    category: 'Resim Gönderme',
    question: 'Sohbetlerde nasıl resim ve medya gönderebilirim?',
    answer: 'Bir sohbet penceresindeyken mesaj yazma alanının sol tarafında bulunan "+" veya ataş simgesine tıklayarak galerinizden fotoğraf seçebilir ya da anlık kamera görüntüsü çekerek gönderebilirsiniz. Gönderilen görseller güvenli sunucularımızda şifrelenerek iletilmektedir.'
  },
  {
    id: 'faq-5',
    category: 'Banlanan Hesap',
    question: 'Hesabım askıya alındı veya yasaklandı (ban), ne yapmalıyım?',
    answer: 'Hesabınızın Topluluk Kurallarımızı (Community Guidelines) veya Kullanım Şartlarımızı ihlal ettiği durumlarda sistemimiz ya da moderatörlerimiz tarafından geçici veya kalıcı olarak askıya alınmış olabilir. Karara itiraz etmek veya detaylı bilgi almak için "Contact" bölümünden Destek talebi oluşturabilirsiniz.'
  }
];

export const ANNOUNCEMENTS_DATA: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Talko V1 Bilgilendirme ve Politika Merkezi Yayında!',
    date: '11 Temmuz 2026',
    author: 'Talko Destek Ekibi',
    content: 'Kullanıcılarımızın haklarını korumak, daha güvenli ve samimi bir topluluk oluşturmak amacıyla yeni Politika ve Bilgi Merkezimizi hayata geçirdik. Bu panel üzerinden kullanım şartlarımıza, gizlilik politikamıza ve gelecek planlarımıza kolayca ulaşabilirsiniz.',
    tag: 'Duyuru'
  },
  {
    id: 'ann-2',
    title: 'Sunucu Altyapımız Tamamen Yenilendi ve Güçlendirildi',
    date: '08 Temmuz 2026',
    author: 'Talko Altyapı Ekibi',
    content: 'Sizlere daha kesintisiz, sıfır gecikmeli ve yüksek performanslı bir sesli/yazılı sohbet deneyimi sunabilmek için ana veri merkezi altyapımızı Firebase Cloud ve küresel CDN ağlarıyla entegre ettik. Artık mesaj iletim hızları ortalama 45 milisaniyenin altına düştü.',
    tag: 'Güncelleme'
  },
  {
    id: 'ann-3',
    title: 'Önemli: Taklitçi ve Sahte Hesaplara Karşı Güvenlik Uyarısı',
    date: '01 Temmuz 2026',
    author: 'Talko Güvenlik',
    content: 'Son dönemlerde kendisini "Talko Destek" veya "Talko Moderatör" olarak tanıtarak şifrelerinizi isteyen kötü niyetli kişilere kesinlikle itibar etmeyiniz. Talko ekibi sizlerden asla şifre veya hassas bilgi talep etmez. Resmi unvanlar ve hesaplar hakkında detaylı kurallara Terms of Service sayfamızdan ulaşabilirsiniz.',
    tag: 'Önemli'
  }
];

export const BUGS_DATA: BugReport[] = [
  {
    id: 'bug-1',
    title: 'Profil resmi yükleme sırasında oluşan kırpma hatası',
    description: 'Yüksek çözünürlüklü JPEG dosyaları yüklenirken kırpma (crop) ekranında donma yaşanıyor ve uygulama arka plana düşüyor.',
    status: 'Düzeltildi',
    severity: 'Orta',
    date: '10 Temmuz 2026',
    reportedBy: 'Kaan Ö.'
  },
  {
    id: 'bug-2',
    title: 'Karanlık modda mesaj balonlarının okunabilirliği',
    description: 'Karanlık mod aktifken gönderilen mavi renkli mesajların üzerindeki beyaz metinlerin kontrast oranı erişilebilirlik standartlarının altında kalıyor.',
    status: 'İnceleniyor',
    severity: 'Düşük',
    date: '09 Temmuz 2026',
    reportedBy: 'Zeynep T.'
  },
  {
    id: 'bug-3',
    title: 'Sesli oda bağlantısının anlık olarak kopması',
    description: 'Wi-Fi ağından hücresel veriye (4G/5G) geçiş yapıldığında sesli odadan otomatik olarak düşülüyor ve elle yeniden bağlanmak gerekiyor.',
    status: 'Açık',
    severity: 'Yüksek',
    date: '07 Temmuz 2026',
    reportedBy: 'Mert S.'
  },
  {
    id: 'bug-4',
    title: 'Büyük emojiler gönderildiğinde klavyenin kapanmaması',
    description: 'Tek bir büyük emoji gönderildiğinde mesaj kutusu temizlenmesine rağmen sanal klavye açık kalmaya devam ediyor.',
    status: 'Düzeltildi',
    severity: 'Düşük',
    date: '28 Haziran 2026',
    reportedBy: 'Esra Y.'
  }
];

export const FEATURES_DATA: FeatureRequest[] = [
  {
    id: 'feat-1',
    title: 'Sesli Odalarda Ekran Paylaşımı Özelliği',
    description: 'Grup sesli odalarında veya ikili görüşmelerde bilgisayar veya mobil cihazın ekranını canlı olarak diğer katılımcılara yansıtabilme imkanı.',
    status: 'Geliştiriliyor',
    votes: 342,
    date: '05 Temmuz 2026',
    createdBy: 'Hasan B.'
  },
  {
    id: 'feat-2',
    title: 'Özel Çıkartmalar ve GIF Paketi Mağazası',
    description: 'Talko topluluğu sanatçıları tarafından çizilmiş sevimli çıkartma (sticker) paketlerinin eklenebileceği ve sohbette kullanılabileceği bir kütüphane.',
    status: 'Planlandı',
    votes: 189,
    date: '08 Temmuz 2026',
    createdBy: 'Selin K.'
  },
  {
    id: 'feat-3',
    title: 'Masaüstü Web ve Mac/Windows İstemcisi',
    description: 'Talko sohbetlerine sadece mobil cihazlardan değil, web tarayıcısı üzerinden veya yerel masaüstü uygulamalarıyla bilgisayardan da erişim sağlanması.',
    status: 'Değerlendiriliyor',
    votes: 512,
    date: '01 Temmuz 2026',
    createdBy: 'Doğukan A.'
  },
  {
    id: 'feat-4',
    title: 'Mesajları Sonradan Düzenleme (Edit) İmkanı',
    description: 'Gönderilen yazılı mesajların ilk 15 dakika içerisinde hataları gidermek amacıyla düzenlenebilmesi ve altında "Düzenlendi" ibaresinin yer alması.',
    status: 'Tamamlandı',
    votes: 275,
    date: '15 Haziran 2026',
    createdBy: 'Melis V.'
  }
];

export const CHANGELOG_DATA: ChangelogItem[] = [
  {
    id: 'ch-1',
    version: 'v1.0.0 (Resmi Lansman)',
    date: '11 Temmuz 2026',
    title: 'Talko V1 Kararlı Sürüm Yayında!',
    changes: {
      added: [
        'Tamamen yenilenen Bilgilendirme ve Politika Merkezi entegre edildi.',
        'Sesli odalarda yeni gürültü engelleme (Noise Suppression) teknolojisi devreye alındı.',
        'Kullanıcı profilleri için özelleştirilebilir durum mesajları (status) özelliği eklendi.',
        'Kullanıcı arayüzüne şık ve akıcı mikro animasyonlar (framer-motion) uygulandı.'
      ],
      changed: [
        'Grup sohbetlerindeki üye limiti 500 kişiden 2000 kişiye yükseltildi.',
        'Profil fotoğrafı yükleme ve sıkıştırma algoritması optimize edilerek kota tasarrufu sağlandı.'
      ],
      fixed: [
        'Grup aramalarında bazı cihazlarda mikrofon sesinin kesilmesi problemi giderildi.',
        'Yatay ekran modunda mesaj kutusunun ekranın dışına taşması hatası düzeltildi.'
      ]
    }
  },
  {
    id: 'ch-2',
    version: 'v0.9.5 (Açık Beta)',
    date: '25 Haziran 2026',
    title: 'Açık Beta İyileştirmeleri ve Güvenlik Yamaları',
    changes: {
      added: [
        'Firebase tabanlı iki aşamalı doğrulama (2FA) altyapısı eklendi.',
        'Yeni raporlama sistemi sayesinde zararlı içerik üreten hesaplar artık doğrudan moderatör panelimize düşüyor.'
      ],
      fixed: [
        'Anlık bildirimlerin (push notification) bazen 10-15 saniye gecikmeli gelmesi sorunu çözüldü.'
      ]
    }
  }
];

export const ROADMAP_DATA: RoadmapItem[] = [
  {
    id: 'road-1',
    title: 'Canlı Ekran Paylaşımı',
    description: 'Sesli odalarda mobil ve masaüstü üzerinden 1080p 60fps kalitesinde gecikmesiz ekran paylaşımı yapabilme.',
    quarter: '2026 Q3',
    status: 'Şimdi',
    category: 'Sosyal'
  },
  {
    id: 'road-2',
    title: 'Gelişmiş Bot Altyapısı ve API',
    description: 'Geliştiricilerin Talko sunucularında çalıştırabileceği, moderasyon, müzik çalma ve mini oyun botları için açık API.',
    quarter: '2026 Q3',
    status: 'Şimdi',
    category: 'Altyapı'
  },
  {
    id: 'road-3',
    title: 'Masaüstü (macOS & Windows) Uygulamaları',
    description: 'Electron tabanlı, yüksek performanslı yerel masaüstü uygulamalarının yayınlanması.',
    quarter: '2026 Q4',
    status: 'Yakında',
    category: 'Mobil'
  },
  {
    id: 'road-4',
    title: 'Uçtan Uca Şifreli Gizli Sohbetler',
    description: 'Mesajların sadece alıcı ve gönderici arasında çözülebileceği, hiçbir sunucuda saklanmayan özel sohbet odaları.',
    quarter: '2026 Q4',
    status: 'Yakında',
    category: 'Güvenlik'
  },
  {
    id: 'road-5',
    title: 'Yapay Zeka Destekli Sesli Çevirmen',
    description: 'Farklı dillerde konuşan kullanıcıların sesli odalardaki konuşmalarını anında birbirlerinin diline çeviren yapay zeka entegrasyonu.',
    quarter: '2027 Q1',
    status: 'Gelecekte',
    category: 'Sosyal'
  }
];
