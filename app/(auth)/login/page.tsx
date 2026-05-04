import Link from 'next/link'
import { LoginForm } from '@/components/forms/login-form'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export const metadata = {
  title: '로그인',
}

export default function LoginPage() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="text-center">
        <CardTitle className="text-xl">다시 만나서 반가워요</CardTitle>
        <CardDescription>이메일로 로그인하세요</CardDescription>
      </CardHeader>

      <CardContent>
        <LoginForm />
      </CardContent>

      <CardFooter className="flex flex-col gap-3 border-t pt-4">
        <Link
          href="#"
          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          비밀번호를 잊으셨나요?
        </Link>
        <p className="text-sm text-muted-foreground">
          계정이 없으신가요?{' '}
          <Link
            href="/register"
            className="font-medium text-foreground hover:underline underline-offset-4"
          >
            회원가입
          </Link>
        </p>
      </CardFooter>
    </Card>
  )
}
