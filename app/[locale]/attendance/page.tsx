"use client"

import { useTranslations } from 'next-intl'
import { Calendar, Clock, Users, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function AttendancePage() {
  const t = useTranslations('navigation')

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{t('attendance')}</h1>
          <p className="text-muted-foreground">Track employee attendance and working hours</p>
        </div>
        <Button>
          <CheckCircle className="mr-2 h-4 w-4" />
          Mark Attendance
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { title: 'Present Today', value: '45', icon: Users, color: 'text-green-600' },
          { title: 'Absent Today', value: '3', icon: Users, color: 'text-red-600' },
          { title: 'Late Arrivals', value: '7', icon: Clock, color: 'text-orange-600' },
          { title: 'Early Departures', value: '2', icon: Calendar, color: 'text-blue-600' }
        ].map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="stat-card">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                </div>
                <Icon className={`h-8 w-8 ${stat.color}`} />
              </div>
            </div>
          )
        })}
      </div>

      <div className="bg-card rounded-xl border">
        <div className="p-6 text-center text-muted-foreground">
          Attendance tracking interface with calendar view, check-in/check-out records, and reporting would be implemented here.
        </div>
      </div>
    </div>
  )
}