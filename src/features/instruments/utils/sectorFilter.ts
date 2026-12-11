import type { Company } from '@/api/instruments/models'

export const ALL_SECTORS = 'all'
export const NO_SECTOR = 'none'

export type SectorGroup = { macroSector: string; sectors: string[] }

type WithSector = Pick<Company, 'macroSector' | 'sector'>

const byName = new Intl.Collator('pl').compare

export const macroSectorValue = (macroSector: string) => `macro:${macroSector}`
export const sectorValue = (macroSector: string, sector: string) => `sector:${macroSector}»${sector}`

export function sectorGroups(companies: WithSector[]): SectorGroup[] {
  const groups = new Map<string, Set<string>>()
  for (const x of companies) {
    if (x.macroSector === null || x.sector === null) continue
    const sectors = groups.get(x.macroSector) ?? new Set<string>()
    groups.set(x.macroSector, sectors.add(x.sector))
  }

  return [...groups]
    .map(([macroSector, sectors]) => ({ macroSector, sectors: [...sectors].sort(byName) }))
    .sort((x, y) => byName(x.macroSector, y.macroSector))
}

export function matchesSector(company: WithSector, filter: string): boolean {
  if (filter === ALL_SECTORS) return true
  if (company.macroSector === null || company.sector === null) return filter === NO_SECTOR
  return filter === macroSectorValue(company.macroSector) || filter === sectorValue(company.macroSector, company.sector)
}
