import { get } from '../client'
import type { CurrentUser } from './models'

export function fetchCurrentUser(signal?: AbortSignal) {
  return get<CurrentUser>('/me', signal)
}
