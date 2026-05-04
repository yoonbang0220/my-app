import Link from 'next/link'
import { RegisterForm } from '@/components/forms/register-form'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export const metadata = {
  title: '회원가입',
}

export default function RegisterPage() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="text-center">
        <CardTitle className="text-xl">계정 만들기</CardTitle>
        <CardDescription>정보를 입력하고 시작하세요</CardDescription>
      </CardHeader>

      <CardContent>
        <RegisterForm />
      </CardContent>

      <CardFooter className="border-t pt-4">
        <p className="w-full text-center text-sm text-muted-foreground">
          이미 계정이 있으신가요?{' '}
          <Link
            href="/login"
            className="font-medium text-foreground hover:underline underline-offset-4"
          >
            로그인
          </Link>
        </p>
      </CardFooter>
    </Card>
  )
}
