import {
  Zap,
  Shield,
  Palette,
  Moon,
  Globe,
  Code,
  type LucideIcon,
} from 'lucide-react'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'

interface Feature {
  icon: LucideIcon
  title: string
  description: string
}

const FEATURES: Feature[] = [
  {
    icon: Zap,
    title: '빠른 성능',
    description:
      'Turbopack이 기본값인 Next.js 16으로 빠른 개발 환경과 최적화된 프로덕션 빌드를 제공합니다.',
  },
  {
    icon: Shield,
    title: '타입 안전',
    description:
      'TypeScript 5 strict 모드로 런타임 오류를 컴파일 타임에 잡아냅니다. Zod로 런타임 유효성 검사도 완벽합니다.',
  },
  {
    icon: Palette,
    title: '아름다운 UI',
    description:
      'ShadcnUI radix-nova 스타일 + Tailwind CSS v4의 oklch 색상 시스템으로 일관된 디자인 시스템을 제공합니다.',
  },
  {
    icon: Moon,
    title: '다크 모드',
    description:
      'next-themes로 라이트/다크/시스템 모드를 완벽 지원. FOWT 없이 부드러운 전환과 localStorage 자동 저장.',
  },
  {
    icon: Globe,
    title: 'SEO 최적화',
    description:
      'Server Components 기반으로 검색 엔진 최적화가 기본 적용됩니다. 메타데이터 API로 동적 OG 태그도 쉽게.',
  },
  {
    icon: Code,
    title: '개발자 경험',
    description:
      'React Hook Form + Zod, TanStack Query, date-fns 등 검증된 라이브러리로 생산성을 극대화합니다.',
  },
]

export function FeaturesSection() {
  return (
    <section className="py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            모든 것이 준비되어 있습니다
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            프로덕션 서비스에 필요한 핵심 요소들을 사전 구성했습니다.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <Card key={feature.title} className="flex flex-col">
              <CardHeader>
                <div className="mb-3 flex size-10 items-center justify-center rounded-lg bg-primary/10">
                  <feature.icon className="size-5 text-primary" />
                </div>
                <CardTitle className="text-base">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
