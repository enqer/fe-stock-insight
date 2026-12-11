import { paths } from './paths'

export const SCREENER_GATE_PARAM = 'gate'
export const SCREENER_PASSING_GATE = 'passing'

export const passingGateScreenerUrl = `${paths.instruments.screener}?${SCREENER_GATE_PARAM}=${SCREENER_PASSING_GATE}`
