import { useEffect, useRef, type ReactNode } from 'react'
import { useAuth, type AuthContextProps } from 'react-oidc-context'
import { TriangleAlert } from 'lucide-react'

import { Button } from '@/shared/components/ui/button'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/shared/components/ui/empty'

function signInFromCurrentPage(auth: AuthContextProps) {
  const search = new URLSearchParams(window.location.search)
  const isFailedCallback = search.has('state') && (search.has('code') || search.has('error'))
  const returnPath = isFailedCallback ? window.location.pathname : window.location.pathname + window.location.search
  return auth.signinRedirect({ state: returnPath })
}

export function AuthGate({ children }: { children: ReactNode }) {
  const auth = useAuth()
  const isRedirecting = useRef(false)
  const mustSignIn = !auth.isLoading && !auth.isAuthenticated && !auth.error

  useEffect(() => {
    if (!mustSignIn || isRedirecting.current) return
    isRedirecting.current = true
    void signInFromCurrentPage(auth)
  }, [auth, mustSignIn])

  if (auth.error && !auth.isAuthenticated) {
    return (
      <div className="grid min-h-svh place-items-center bg-background p-6">
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <TriangleAlert />
            </EmptyMedia>
            <EmptyTitle>Nie udało się zalogować</EmptyTitle>
            <EmptyDescription>
              Serwer logowania nie odpowiada albo sesja wygasła. Spróbuj zalogować się ponownie.
              {import.meta.env.DEV && <code className="mt-2 block font-mono text-xs">{auth.error.message}</code>}
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent className="flex-row justify-center">
            <Button onClick={() => void signInFromCurrentPage(auth)}>Zaloguj się</Button>
          </EmptyContent>
        </Empty>
      </div>
    )
  }

  if (!auth.isAuthenticated) return null

  return children
}
