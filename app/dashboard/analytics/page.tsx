import { TrendingUp, TrendingDown, Eye, Users } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const METRICS = [
  {
    title: '페이지뷰',
    value: '284,391',
    change: '+18.2%',
    trend: 'up',
    icon: Eye,
    description: '이번 달',
  },
  {
    title: '순 방문자',
    value: '48,291',
    change: '+8.2%',
    trend: 'up',
    icon: Users,
    description: '이번 달',
  },
  {
    title: '이탈률',
    value: '42.3%',
    change: '-3.1%',
    trend: 'down',
    icon: TrendingDown,
    description: '이번 달',
  },
  {
    title: '평균 세션',
    value: '3분 24초',
    change: '+0.8%',
    trend: 'up',
    icon: TrendingUp,
    description: '이번 달',
  },
]

const TOP_PAGES = [
  { path: '/', views: 84230, change: '+12%' },
  { path: '/dashboard', views: 61840, change: '+5%' },
  { path: '/login', views: 32190, change: '-2%' },
  { path: '/register', views: 18450, change: '+21%' },
  { path: '/dashboard/analytics', views: 9820, change: '+44%' },
]

const TRAFFIC_SOURCES = [
  { source: '직접 접속', sessions: 18420, percent: 38 },
  { source: '검색 엔진', sessions: 14310, percent: 30 },
  { source: '소셜 미디어', sessions: 9650, percent: 20 },
  { source: '추천 링크', sessions: 5910, percent: 12 },
]

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      {/* 주요 지표 */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {METRICS.map((m) => {
          const Icon = m.icon
          const isUp = m.trend === 'up'
          return (
            <Card key={m.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {m.title}
                </CardTitle>
                <Icon className="size-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{m.value}</p>
                <p className="mt-1 flex items-center gap-1 text-xs">
                  <span className={isUp ? 'text-emerald-600' : 'text-red-500'}>
                    {m.change}
                  </span>
                  <span className="text-muted-foreground">{m.description}</span>
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* 인기 페이지 */}
        <Card>
          <CardHeader>
            <CardTitle>인기 페이지</CardTitle>
            <CardDescription>조회수 기준 상위 5개 페이지</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {TOP_PAGES.map((page) => (
                <div key={page.path} className="flex items-center justify-between">
                  <span className="text-sm font-mono text-muted-foreground">
                    {page.path}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium">
                      {page.views.toLocaleString()}
                    </span>
                    <Badge
                      variant={page.change.startsWith('+') ? 'default' : 'secondary'}
                      className="text-xs"
                    >
                      {page.change}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* 트래픽 소스 */}
        <Card>
          <CardHeader>
            <CardTitle>트래픽 소스</CardTitle>
            <CardDescription>유입 경로별 세션 수</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {TRAFFIC_SOURCES.map((s) => (
                <div key={s.source} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{s.source}</span>
                    <span className="text-muted-foreground">
                      {s.sessions.toLocaleString()} ({s.percent}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{ width: `${s.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
