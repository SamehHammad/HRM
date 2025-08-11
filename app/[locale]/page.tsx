import { StatsCards } from '@/components/dashboard/stats-cards'
import { DepartmentChart } from '@/components/dashboard/department-chart'
import { RecruitmentSection } from '@/components/dashboard/recruitment-section'
import { RequestPanel } from '@/components/dashboard/request-panel'

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <StatsCards />
      
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <DepartmentChart />
        </div>
        <div className="xl:col-span-1">
          <RequestPanel />
        </div>
      </div>
      
      <RecruitmentSection />
    </div>
  )
}