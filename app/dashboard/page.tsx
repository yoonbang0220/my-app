import { Users, Eye, TrendingUp, DollarSign } from 'lucide-react'
import { StatsCard } from '@/components/dashboard/stats-card'
import { RecentActivity } from '@/components/dashboard/recent-activity'
import { QuickActions } from '@/components/dashboard/quick-actions'
import { DataTable } from '@/components/dashboard/data-table'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'

const STATS = [
  {
    title: '총 사용자',
    value: '12,543',
    change: '+12.5%',
    changeType: 'increase' as const,
    icon: Users,
    description: '지난 달 대비',
  },
  {
    title: '월간 방문자',
    value: '48,291',
    change: '+8.2%',
    changeType: 'increase' as const,
    icon: Eye,
    description: '지난 달 대비',
  },
  {
    title: '전환율',
    value: '3.24%',
    change: '-0.4%',
    changeType: 'decrease' as const,
    icon: TrendingUp,
    description: '지난 달 대비',
  },
  {
    title: '월간 수익',
    value: '₩8,432,000',
    change: '+23.1%',
    changeType: 'increase' as const,
    icon: DollarSign,
    description: '지난 달 대비',
  },
]

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* 통계 카드 */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((stat) => (
          <StatsCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* 중단 섹션: 최근 활동 + 빠른 액션 */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>최근 활동</CardTitle>
            <CardDescription>최근 사용자 활동 내역입니다.</CardDescription>
          </CardHeader>
          <CardContent>
            <RecentActivity />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>빠른 액션</CardTitle>
            <CardDescription>자주 사용하는 작업을 빠르게 실행하세요.</CardDescription>
          </CardHeader>
          <CardContent>
            <QuickActions />
          </CardContent>
        </Card>
      </div>

      {/* 사용자 테이블 */}
      <Card>
        <CardHeader>
          <CardTitle>사용자 목록</CardTitle>
          <CardDescription>
            전체 사용자 목록을 관리합니다. 이름이나 가입일로 정렬할 수 있습니다.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable />
        </CardContent>
      </Card>
    </div>
  )
}
