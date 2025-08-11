"use client"

import { useTranslations } from 'next-intl'
import { Users, UserMinus, Plane, Fingerprint } from 'lucide-react'

export function StatsCards() {
  const t = useTranslations('dashboard')

  const stats = [
    {
      title: t('todayPresents'),
      value: '2',
      icon: Fingerprint,
      color: 'text-green-600 bg-green-50 dark:bg-green-900/20'
    },
    {
      title: t('todayAbsents'),
      value: '21',
      icon: UserMinus,
      color: 'text-red-600 bg-red-50 dark:bg-red-900/20'
    },
    {
      title: t('todayLeave'),
      value: '7',
      icon: Plane,
      color: 'text-blue-600 bg-blue-50 dark:bg-blue-900/20'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <div key={index} className="stat-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
                <p className="text-3xl font-bold mt-2">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${stat.color}`}>
                <Icon className="h-6 w-6" />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}