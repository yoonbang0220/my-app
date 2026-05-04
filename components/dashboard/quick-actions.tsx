'use client'

import { Plus, Download, Share2, RefreshCw } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'

const ACTIONS = [
  {
    label: '새 항목 추가',
    icon: Plus,
    onClick: () => toast.success('새 항목이 추가되었습니다.'),
  },
  {
    label: '데이터 내보내기',
    icon: Download,
    onClick: () => toast.info('내보내기가 시작되었습니다.'),
  },
  {
    label: '공유하기',
    icon: Share2,
    onClick: () => toast.success('링크가 클립보드에 복사되었습니다.'),
  },
  {
    label: '데이터 새로고침',
    icon: RefreshCw,
    onClick: () => toast.loading('데이터를 가져오는 중...'),
  },
]

export function QuickActions() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {ACTIONS.map((action) => (
        <Button
          key={action.label}
          variant="outline"
          className="h-auto flex-col gap-2 py-4"
          onClick={action.onClick}
        >
          <action.icon className="size-5" />
          <span className="text-xs font-medium">{action.label}</span>
        </Button>
      ))}
    </div>
  )
}
