"use client"

import { useTranslations } from 'next-intl'
import { DollarSign, Calculator, FileText, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function PayrollPage() {
  const t = useTranslations('navigation')

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">{t('payroll')}</h1>
          <p className="text-muted-foreground">Manage employee salaries and payroll processing</p>
        </div>
        <Button>
          <Calculator className="mr-2 h-4 w-4" />
          Process Payroll
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { title: 'Total Payroll', value: '$125,400', icon: DollarSign, color: 'text-green-600' },
          { title: 'Processed', value: '42', icon: FileText, color: 'text-blue-600' },
          { title: 'Pending', value: '8', icon: Clock, color: 'text-orange-600' },
          { title: 'Growth', value: '+12%', icon: TrendingUp, color: 'text-green-600' }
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
          Payroll management interface with salary calculations, tax deductions, and payment processing would be implemented here.
        </div>
      </div>
    </div>
  )
}