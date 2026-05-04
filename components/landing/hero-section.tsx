import Link from 'next/link'
import { ArrowRight, GitBranch } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-32">
      {/* 배경 그라디언트 */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-background to-background"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {/* 헤딩 */}
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            빠르게 시작하는{' '}
            <span className="text-primary">모던 웹 개발</span>
          </h1>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Next.js 16 App Router, TypeScript, Tailwind CSS v4, ShadcnUI로
            구성된 프로덕션 레디 스타터킷. 바퀴를 다시 발명하지 않고 바로
            시작하세요.
          </p>

          {/* CTA 버튼 */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" asChild>
              <Link href="/dashboard">
                대시보드 보기
                <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitBranch className="mr-2 size-4" />
                GitHub 보기
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
