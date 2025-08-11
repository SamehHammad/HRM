"use client"

import { useTranslations, useLocale } from 'next-intl'
import { 
  Home,
  Users,
  Calendar,
  Award,
  Building,
  Plane,
  DollarSign,
  Bell,
  CreditCard,
  ShoppingCart,
  FolderOpen,
  UserPlus,
  FileText,
  Star,
  Settings,
  MessageCircle,
  Calculator,
  Shield,
  Heart,
  TrendingUp,
  ArrowUpDown,
  AlertTriangle,
  PieChart,
  Clock,
  UserCheck,
  X
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

const navigationItems = [
  { key: 'dashboard', icon: Home, href: '/' },
  { key: 'attendance', icon: Calendar, href: '/attendance' },
  { key: 'award', icon: Award, href: '/award' },
  { key: 'department', icon: Building, href: '/department' },
  { key: 'employee', icon: Users, href: '/employee' },
  { key: 'leave', icon: Plane, href: '/leave' },
  { key: 'loan', icon: DollarSign, href: '/loan' },
  { key: 'noticeBoard', icon: Bell, href: '/notice-board' },
  { key: 'payroll', icon: CreditCard, href: '/payroll' },
  { key: 'procurement', icon: ShoppingCart, href: '/procurement' },
  { key: 'projectManagement', icon: FolderOpen, href: '/project-management' },
  { key: 'recruitment', icon: UserPlus, href: '/recruitment' },
  { key: 'reports', icon: FileText, href: '/reports' },
  { key: 'rewardPoints', icon: Star, href: '/reward-points' },
  { key: 'setupRules', icon: Settings, href: '/setup-rules' },
  { key: 'settings', icon: Settings, href: '/settings' },
  { key: 'message', icon: MessageCircle, href: '/message' },
  { key: 'taxLaw', icon: Calculator, href: '/tax-law' },
  { key: 'socialSecurity', icon: Shield, href: '/social-security' },
  { key: 'healthInsurance', icon: Heart, href: '/health-insurance' },
  { key: 'salaryCalculations', icon: TrendingUp, href: '/salary-calculations' },
  { key: 'standardTransactions', icon: ArrowUpDown, href: '/standard-transactions' },
  { key: 'advancedTransactions', icon: ArrowUpDown, href: '/advanced-transactions' },
  { key: 'disciplinaryActions', icon: AlertTriangle, href: '/disciplinary-actions' },
  { key: 'costCenter', icon: PieChart, href: '/cost-center' },
  { key: 'reportGenerator', icon: FileText, href: '/report-generator' },
  { key: 'timeAndAttendance', icon: Clock, href: '/time-attendance' },
  { key: 'selfService', icon: UserCheck, href: '/self-service' },
]

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const t = useTranslations('navigation')
  const locale = useLocale()

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden" 
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <aside className={cn(
        "fixed left-0 top-0 z-50 h-full w-64 bg-card border-r transition-transform duration-200 ease-in-out",
        "md:relative md:translate-x-0",
        locale === 'ar' ? 'md:order-2' : 'md:order-1',
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex items-center justify-between p-4 border-b md:hidden">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">
              Y
            </div>
            <span className="text-xl font-bold text-primary">HRM</span>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <ScrollArea className="h-full px-3 py-4">
          <nav className="space-y-1">
            {navigationItems.map((item) => {
              const Icon = item.icon
              return (
                <a
                  key={item.key}
                  href={`/${locale}${item.href}`}
                  className={cn(
                    "sidebar-item",
                    item.key === 'dashboard' && "active"
                  )}
                  onClick={onClose}
                >
                  <Icon className="h-4 w-4" />
                  <span className="truncate">{t(item.key)}</span>
                </a>
              )
            })}
          </nav>
        </ScrollArea>
      </aside>
    </>
  )
}