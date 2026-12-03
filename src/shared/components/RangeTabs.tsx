import { Tabs, TabsList, TabsTrigger } from '@/shared/components/ui/tabs'

type RangeTabsProps<TRange extends string> = {
  ranges: readonly TRange[]
  value: TRange
  onChange: (range: TRange) => void
}

export function RangeTabs<TRange extends string>({ ranges, value, onChange }: RangeTabsProps<TRange>) {
  return (
    <Tabs value={value} onValueChange={(next) => onChange(next as TRange)}>
      <TabsList aria-label="Zakres" className="rounded-md">
        {ranges.map((x) => (
          <TabsTrigger key={x} value={x} className="rounded-sm px-2.5 text-xs">
            {x}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  )
}
