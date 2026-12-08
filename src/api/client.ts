import { userManager } from '@/shared/auth/userManager'

const BASE_URL = (import.meta.env.VITE_API_URL ?? '/api').replace(/\/$/, '')

export class ApiError extends Error {
  readonly status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

export const isNotFound = (error: unknown) => error instanceof ApiError && error.status === 404

export async function get<T>(path: string, signal?: AbortSignal): Promise<T> {
  const user = await userManager.getUser()
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { Accept: 'application/json', ...(user && { Authorization: `Bearer ${user.access_token}` }) },
    signal,
  })
  if (response.status === 401 && user?.expired) await userManager.removeUser()
  if (!response.ok) throw new ApiError(response.status, `GET ${path} → ${response.status}`)
  return response.json() as Promise<T>
}
