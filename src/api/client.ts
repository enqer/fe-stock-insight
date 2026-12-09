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

export const isBadRequest = (error: unknown) => error instanceof ApiError && error.status === 400

async function request(
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
  path: string,
  body?: unknown,
  signal?: AbortSignal,
) {
  const user = await userManager.getUser()
  const response = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: {
      Accept: 'application/json',
      ...(body !== undefined && { 'Content-Type': 'application/json' }),
      ...(user && { Authorization: `Bearer ${user.access_token}` }),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal,
  })
  if (response.status === 401 && user?.expired) await userManager.removeUser()
  if (!response.ok) throw new ApiError(response.status, `${method} ${path} → ${response.status}`)
  return response
}

export async function get<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await request('GET', path, undefined, signal)
  return response.json() as Promise<T>
}

export async function post<T = void>(path: string, body: unknown): Promise<T> {
  const response = await request('POST', path, body)
  return (response.status === 204 ? undefined : await response.json()) as T
}

export async function put(path: string): Promise<void> {
  await request('PUT', path)
}

export async function patch(path: string, body: unknown): Promise<void> {
  await request('PATCH', path, body)
}

export async function del(path: string): Promise<void> {
  await request('DELETE', path)
}
