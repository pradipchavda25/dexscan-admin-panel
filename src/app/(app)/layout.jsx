import { ApplicationLayout } from './application-layout'
import { AuthGuard } from '@/components/auth-guard'

export default async function RootLayout({ children }) {
  return (
    <AuthGuard>
      <ApplicationLayout>{children}</ApplicationLayout>
    </AuthGuard>
  )
}
