'use client'

import { useState } from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Separator } from '@/components/ui/separator'

export default function SettingsPage() {
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    weekly: true,
  })

  return (
    <div className="space-y-6 max-w-2xl">
      {/* 프로필 설정 */}
      <Card>
        <CardHeader>
          <CardTitle>프로필 설정</CardTitle>
          <CardDescription>계정 기본 정보를 수정합니다.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">이름</Label>
            <Input id="name" placeholder="홍길동" defaultValue="관리자" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">이메일</Label>
            <Input id="email" type="email" placeholder="name@example.com" defaultValue="admin@example.com" />
          </div>
          <Button>변경사항 저장</Button>
        </CardContent>
      </Card>

      {/* 알림 설정 */}
      <Card>
        <CardHeader>
          <CardTitle>알림 설정</CardTitle>
          <CardDescription>알림 수신 방식을 설정합니다.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">이메일 알림</p>
              <p className="text-xs text-muted-foreground">중요 이벤트를 이메일로 받습니다.</p>
            </div>
            <Switch
              checked={notifications.email}
              onCheckedChange={(v) => setNotifications((p) => ({ ...p, email: v }))}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">푸시 알림</p>
              <p className="text-xs text-muted-foreground">브라우저 푸시 알림을 받습니다.</p>
            </div>
            <Switch
              checked={notifications.push}
              onCheckedChange={(v) => setNotifications((p) => ({ ...p, push: v }))}
            />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">주간 리포트</p>
              <p className="text-xs text-muted-foreground">매주 월요일 주간 요약을 받습니다.</p>
            </div>
            <Switch
              checked={notifications.weekly}
              onCheckedChange={(v) => setNotifications((p) => ({ ...p, weekly: v }))}
            />
          </div>
        </CardContent>
      </Card>

      {/* 위험 구역 */}
      <Card className="border-destructive/50">
        <CardHeader>
          <CardTitle className="text-destructive">위험 구역</CardTitle>
          <CardDescription>되돌릴 수 없는 작업입니다. 신중하게 진행하세요.</CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="destructive">계정 삭제</Button>
        </CardContent>
      </Card>
    </div>
  )
}
