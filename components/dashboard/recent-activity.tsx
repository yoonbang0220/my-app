import { formatDistanceToNow } from 'date-fns'
import { ko } from 'date-fns/locale'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'

interface Activity {
  id: string
  user: { name: string; email: string; avatar?: string }
  action: string
  target: string
  time: Date
  type: 'create' | 'update' | 'delete' | 'login'
}

const RECENT_ACTIVITIES: Activity[] = [
  {
    id: '1',
    user: { name: '김민준', email: 'minjun@example.com' },
    action: '새 프로젝트 생성',
    target: 'NextStarter v2',
    time: new Date(Date.now() - 1000 * 60 * 5),
    type: 'create',
  },
  {
    id: '2',
    user: { name: '이서연', email: 'seoyeon@example.com' },
    action: '설정 업데이트',
    target: '알림 설정',
    time: new Date(Date.now() - 1000 * 60 * 23),
    type: 'update',
  },
  {
    id: '3',
    user: { name: '박도현', email: 'dohyeon@example.com' },
    action: '로그인',
    target: '웹 브라우저',
    time: new Date(Date.now() - 1000 * 60 * 60),
    type: 'login',
  },
  {
    id: '4',
    user: { name: '최지우', email: 'jiwoo@example.com' },
    action: '파일 삭제',
    target: 'old-backup.zip',
    time: new Date(Date.now() - 1000 * 60 * 120),
    type: 'delete',
  },
  {
    id: '5',
    user: { name: '정하은', email: 'haeun@example.com' },
    action: '새 사용자 초대',
    target: 'team@example.com',
    time: new Date(Date.now() - 1000 * 60 * 180),
    type: 'create',
  },
]

const TYPE_BADGE: Record<Activity['type'], { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
  create: { label: '생성', variant: 'default' },
  update: { label: '수정', variant: 'secondary' },
  delete: { label: '삭제', variant: 'destructive' },
  login: { label: '로그인', variant: 'outline' },
}

export function RecentActivity() {
  return (
    <div className="space-y-1">
      {RECENT_ACTIVITIES.map((activity, index) => (
        <div key={activity.id}>
          <div className="flex items-start gap-4 py-3">
            <Avatar className="size-8 shrink-0">
              <AvatarImage src={activity.user.avatar} alt={activity.user.name} />
              <AvatarFallback className="text-xs">
                {activity.user.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-medium text-foreground">
                  {activity.user.name}
                </span>
                <Badge variant={TYPE_BADGE[activity.type].variant} className="text-xs h-5">
                  {TYPE_BADGE[activity.type].label}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground mt-0.5 truncate">
                {activity.action}: <span className="font-medium">{activity.target}</span>
              </p>
            </div>
            <time className="text-xs text-muted-foreground shrink-0">
              {formatDistanceToNow(activity.time, { addSuffix: true, locale: ko })}
            </time>
          </div>
          {index < RECENT_ACTIVITIES.length - 1 && <Separator />}
        </div>
      ))}
    </div>
  )
}
