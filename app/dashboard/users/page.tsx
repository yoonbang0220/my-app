import { Users, UserCheck, UserX, UserPlus } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { DataTable } from '@/components/dashboard/data-table'

const STATS = [
  {
    title: '전체 사용자',
    value: '12,543',
    change: '+12.5%',
    icon: Users,
  },
  {
    title: '활성 사용자',
    value: '9,821',
    change: '+8.1%',
    icon: UserCheck,
  },
  {
    title: '비활성 사용자',
    value: '2,134',
    change: '-2.3%',
    icon: UserX,
  },
  {
    title: '이번 달 신규',
    value: '588',
    change: '+31.2%',
    icon: UserPlus,
  },
]

export default function UsersPage() {
  return (
    <div className="space-y-6">
      {/* 사용자 통계 */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((s) => {
          const Icon = s.icon
          const isUp = s.change.startsWith('+')
          return (
            <Card key={s.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {s.title}
                </CardTitle>
                <Icon className="size-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{s.value}</p>
                <p className={`mt-1 text-xs ${isUp ? 'text-emerald-600' : 'text-red-500'}`}>
                  {s.change} 지난 달 대비
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* 사용자 테이블 */}
      <Card>
        <CardHeader>
          <CardTitle>사용자 관리</CardTitle>
          <CardDescription>
            전체 사용자 목록입니다. 이름이나 가입일로 정렬할 수 있습니다.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable />
        </CardContent>
      </Card>
    </div>
  )
}
