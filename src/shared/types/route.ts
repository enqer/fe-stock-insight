import type { Params } from 'react-router-dom'

export type RouteHandle = {
  crumb: string | ((params: Params) => string)
}
