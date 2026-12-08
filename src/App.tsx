import { QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider } from 'react-oidc-context'
import type { User } from 'oidc-client-ts'
import { RouterProvider } from 'react-router-dom'

import { queryClient } from '@/api/queryClient'
import { router } from '@/router'
import { AuthGate } from '@/shared/auth/AuthGate'
import { userManager } from '@/shared/auth/userManager'
import { ThemeProvider } from '@/shared/theme'
import { TooltipProvider } from '@/shared/components/ui/tooltip'

const returnToSignInStart = (user: User | undefined) =>
  void router.navigate((user?.state as string | undefined) ?? '/', { replace: true })

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider userManager={userManager} onSigninCallback={returnToSignInStart}>
        <AuthGate>
          <QueryClientProvider client={queryClient}>
            <TooltipProvider>
              <RouterProvider router={router} />
            </TooltipProvider>
          </QueryClientProvider>
        </AuthGate>
      </AuthProvider>
    </ThemeProvider>
  )
}
