/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type CategoryId =
  | 'Terms of Service'
  | 'Privacy Policy'
  | 'Community Guidelines'
  | 'Trust Center'
  | 'Help Center'
  | 'Announcements'
  | 'About Talko'
  | 'Contact'
  | 'Bug Reports'
  | 'Feature Requests'
  | 'Changelog'
  | 'Roadmap'
  | 'Legal';

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Announcement {
  id: string;
  title: string;
  date: string;
  author: string;
  content: string;
  tag: 'Duyuru' | 'Güncelleme' | 'Önemli' | 'Etkinlik';
}

export interface BugReport {
  id: string;
  title: string;
  description: string;
  status: 'Açık' | 'İnceleniyor' | 'Düzeltildi' | 'Reddedildi';
  severity: 'Düşük' | 'Orta' | 'Yüksek' | 'Kritik';
  date: string;
  reportedBy: string;
}

export interface FeatureRequest {
  id: string;
  title: string;
  description: string;
  status: 'Öneri' | 'Değerlendiriliyor' | 'Planlandı' | 'Geliştiriliyor' | 'Tamamlandı';
  votes: number;
  date: string;
  createdBy: string;
}

export interface ChangelogItem {
  id: string;
  version: string;
  date: string;
  title: string;
  changes: {
    added?: string[];
    changed?: string[];
    fixed?: string[];
    removed?: string[];
  };
}

export interface RoadmapItem {
  id: string;
  title: string;
  description: string;
  quarter: string;
  status: 'Şimdi' | 'Yakında' | 'Gelecekte';
  category: 'Mobil' | 'Altyapı' | 'Tasarım' | 'Güvenlik' | 'Sosyal';
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  type: 'Destek' | 'İş Birliği' | 'Hata Bildirimi' | 'Öneri';
  subject: string;
  message: string;
  date: string;
}
