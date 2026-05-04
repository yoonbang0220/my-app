import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <p className="text-8xl font-bold text-muted-foreground/30 select-none">
        404
      </p>
      <h1 className="mt-4 text-2xl font-bold text-foreground">
        페이지를 찾을 수 없습니다
      </h1>
      <p className="mt-2 text-muted-foreground">
        요청하신 페이지가 존재하지 않거나 이동되었을 수 있습니다.
      </p>
      <Button className="mt-8" asChild>
        <Link href="/">
          <ArrowLeft className="mr-2 size-4" />
          홈으로 돌아가기
        </Link>
      </Button>
    </div>
  )
}
