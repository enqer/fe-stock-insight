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
  const response = await fetch(`${BASE_URL}${path}`, { headers: { Accept: 'application/json' }, signal })
  if (!response.ok) throw new ApiError(response.status, `GET ${path} → ${response.status}`)
  return response.json() as Promise<T>
}
