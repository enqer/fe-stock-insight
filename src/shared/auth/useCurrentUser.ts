import { useQuery } from '@tanstack/react-query'
import { useAuth } from 'react-oidc-context'

import { fetchCurrentUser } from '@/api/users'

export function useCurrentUser() {
  const profile = useAuth().user?.profile
  const { data: savedUser } = useQuery({
    queryKey: ['me'],
    queryFn: ({ signal }) => fetchCurrentUser(signal),
    staleTime: Infinity,
  })
  const name = savedUser?.userName ?? profile?.preferred_username ?? ''

  return { name, email: savedUser?.email ?? profile?.email ?? '', initials: name.slice(0, 2).toUpperCase() }
}
