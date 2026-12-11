import type { ScreenerVerdict } from '@/api/screener/models'
import { Badge } from '@/shared/components/ui/badge'
import { GATE_REASON_LABEL } from '@/shared/config/gateReasons'

export function GateVerdictLabel({ verdict }: { verdict: ScreenerVerdict | null | undefined }) {
  if (verdict === undefined) return <span className="text-muted-foreground">…</span>
  if (verdict === null) return <span className="text-xs text-muted-foreground">Poza modelem</span>
  if (verdict.gateReason === 'Passed') return <Badge variant="gain">{GATE_REASON_LABEL.Passed}</Badge>
  return <span className="text-xs text-muted-foreground">{GATE_REASON_LABEL[verdict.gateReason]}</span>
}
