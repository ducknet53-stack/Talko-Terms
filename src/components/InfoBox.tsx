/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Info, AlertTriangle, AlertOctagon, ShieldCheck } from 'lucide-react';

interface InfoBoxProps {
  type: 'bilgi' | 'dikkat' | 'yasak' | 'guvenlik';
  title?: string;
  children: React.ReactNode;
}

export default function InfoBox({ type, title, children }: InfoBoxProps) {
  const config = {
    bilgi: {
      bgColor: 'bg-blue-50/70 dark:bg-blue-950/20',
      borderColor: 'border-blue-200 dark:border-blue-900',
      textColor: 'text-blue-800 dark:text-blue-300',
      titleColor: 'text-blue-900 dark:text-blue-200',
      iconColor: 'text-blue-500 dark:text-blue-400',
      icon: Info,
      defaultTitle: 'BİLGİ',
    },
    dikkat: {
      bgColor: 'bg-amber-50/70 dark:bg-amber-950/20',
      borderColor: 'border-amber-200 dark:border-amber-900',
      textColor: 'text-amber-800 dark:text-amber-300',
      titleColor: 'text-amber-900 dark:text-amber-200',
      iconColor: 'text-amber-500 dark:text-amber-400',
      icon: AlertTriangle,
      defaultTitle: 'DİKKAT',
    },
    yasak: {
      bgColor: 'bg-red-50/70 dark:bg-red-950/20',
      borderColor: 'border-red-200 dark:border-red-900',
      textColor: 'text-red-800 dark:text-red-300',
      titleColor: 'text-red-900 dark:text-red-200',
      iconColor: 'text-red-500 dark:text-red-400',
      icon: AlertOctagon,
      defaultTitle: 'YASAK / İHLAL',
    },
    guvenlik: {
      bgColor: 'bg-emerald-50/70 dark:bg-emerald-950/20',
      borderColor: 'border-emerald-200 dark:border-emerald-900',
      textColor: 'text-emerald-800 dark:text-emerald-300',
      titleColor: 'text-emerald-900 dark:text-emerald-200',
      iconColor: 'text-emerald-500 dark:text-emerald-400',
      icon: ShieldCheck,
      defaultTitle: 'GÜVENLİK',
    },
  }[type];

  const IconComponent = config.icon;

  return (
    <div
      className={`my-5 flex gap-4 rounded-xl border p-4.5 shadow-xs transition-all duration-200 ${config.bgColor} ${config.borderColor} ${config.textColor}`}
    >
      <div className="flex shrink-0 items-start pt-0.5">
        <IconComponent className={`h-5.5 w-5.5 ${config.iconColor}`} />
      </div>
      <div className="flex-1 space-y-1">
        <h5 className={`font-display text-sm font-bold tracking-wide uppercase ${config.titleColor}`}>
          {title || config.defaultTitle}
        </h5>
        <div className="text-sm leading-relaxed font-sans font-normal opacity-95">
          {children}
        </div>
      </div>
    </div>
  );
}
