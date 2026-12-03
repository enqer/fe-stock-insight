import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/shared/components/ui/select'
import { formatSentenceCase } from '@/shared/lib/format'
import { ALL_SECTORS, NO_SECTOR, macroSectorValue, sectorValue, type SectorGroup } from '../utils/sectorFilter'

type SectorSelectProps = {
  groups: SectorGroup[]
  value: string
  onChange: (value: string) => void
}

export function SectorSelect({ groups, value, onChange }: SectorSelectProps) {
  const labelByValue = new Map<string, string>([
    [ALL_SECTORS, 'Wszystkie'],
    [NO_SECTOR, 'Brak sektora'],
    ...groups.flatMap((x) => [
      [macroSectorValue(x.macroSector), formatSentenceCase(x.macroSector)] as const,
      ...x.sectors.map((y) => [sectorValue(x.macroSector, y), formatSentenceCase(y)] as const),
    ]),
  ])

  return (
    <Select value={value} onValueChange={(next) => onChange(next ?? ALL_SECTORS)}>
      <SelectTrigger className="w-full max-w-64">
        <span className="flex items-center gap-1">
          <span className="px-1.5 py-1 text-xs text-muted-foreground">Sektor:</span>
          <SelectValue>{(current: string) => labelByValue.get(current)}</SelectValue>
        </span>
      </SelectTrigger>
      <SelectContent alignItemWithTrigger={false} className="max-h-96">
        <SelectGroup>
          <SelectItem value={ALL_SECTORS}>{labelByValue.get(ALL_SECTORS)}</SelectItem>
          <SelectItem value={NO_SECTOR}>{labelByValue.get(NO_SECTOR)}</SelectItem>
        </SelectGroup>
        {groups.map((x) => (
          <SelectGroup key={x.macroSector}>
            <SelectSeparator />
            <SelectLabel>{formatSentenceCase(x.macroSector)}</SelectLabel>
            <SelectItem value={macroSectorValue(x.macroSector)} className="font-medium">
              Cały makrosektor
            </SelectItem>
            {x.sectors.map((y) => (
              <SelectItem key={y} value={sectorValue(x.macroSector, y)} className="pl-4">
                {formatSentenceCase(y)}
              </SelectItem>
            ))}
          </SelectGroup>
        ))}
      </SelectContent>
    </Select>
  )
}
