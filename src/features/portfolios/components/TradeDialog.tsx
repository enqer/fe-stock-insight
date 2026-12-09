import { useState, type FormEvent } from 'react'

import { isBadRequest } from '@/api/client'
import type { PortfolioPosition, TradeSide } from '@/api/portfolios/models'
import { Button } from '@/shared/components/ui/button'
import { Command, CommandEmpty, CommandInput, CommandItem, CommandList } from '@/shared/components/ui/command'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shared/components/ui/dialog'
import { Input } from '@/shared/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/components/ui/select'
import { useCompanies } from '@/shared/hooks/useCompanies'
import { formatQuantity } from '@/shared/lib/format'
import { useAddTrade } from '../hooks/useAddTrade'
import { todayIsoDate } from '../utils/todayIsoDate'
import { FormField } from './FormField'

const SIDE_LABEL: Record<TradeSide, string> = { Buy: 'Kupno', Sell: 'Sprzedaż' }

function emptyChoicesMessage(side: TradeSide, areCompaniesLoading: boolean) {
  if (side === 'Sell') return 'Portfel nie ma akcji do sprzedania.'
  return areCompaniesLoading ? 'Wczytywanie spółek…' : 'Brak spółek.'
}

type TradeDialogProps = {
  portfolioId: string
  positions: PortfolioPosition[]
}

export function TradeDialog({ portfolioId, positions }: TradeDialogProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [side, setSide] = useState<TradeSide>('Buy')
  const [ticker, setTicker] = useState('')
  const [date, setDate] = useState(todayIsoDate)
  const [quantity, setQuantity] = useState('')
  const [price, setPrice] = useState('')
  const [fee, setFee] = useState('0')
  const { data: companies, isPending: areCompaniesLoading } = useCompanies()
  const addTrade = useAddTrade(portfolioId)

  const choices =
    side === 'Buy'
      ? (companies ?? []).map((x) => ({ ticker: x.ticker, name: x.name, hint: undefined }))
      : positions.map((x) => ({ ticker: x.ticker, name: x.name, hint: `${formatQuantity(x.quantity)} szt.` }))
  const chosen = choices.find((x) => x.ticker === ticker)

  const changeOpen = (open: boolean) => {
    setIsOpen(open)
    addTrade.reset()
  }

  const changeSide = (next: TradeSide) => {
    setSide(next)
    setTicker('')
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    addTrade.mutate(
      { side, date, ticker, quantity: Number(quantity), price: Number(price), fee: Number(fee) },
      {
        onSuccess: () => {
          setTicker('')
          setQuantity('')
          setPrice('')
          setFee('0')
          setIsOpen(false)
        },
      },
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={changeOpen}>
      <DialogTrigger render={<Button />}>Kup / sprzedaj</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Transakcja</DialogTitle>
          <DialogDescription>Kupno albo sprzedaż akcji spółki z GPW.</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="grid gap-3">
          <FormField label="Operacja">
            <Select value={side} onValueChange={(value) => changeSide(value ?? 'Buy')}>
              <SelectTrigger className="w-full">
                <SelectValue>{(value: TradeSide) => SIDE_LABEL[value]}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Buy">{SIDE_LABEL.Buy}</SelectItem>
                <SelectItem value="Sell">{SIDE_LABEL.Sell}</SelectItem>
              </SelectContent>
            </Select>
          </FormField>
          <div className="grid gap-1.5 text-sm font-medium">
            <span>
              Spółka
              {chosen && (
                <span className="ml-1 font-normal text-muted-foreground">
                  — {chosen.ticker}, {chosen.name}
                </span>
              )}
            </span>
            <Command className="rounded-lg border">
              <CommandInput
                placeholder={side === 'Buy' ? 'Szukaj po tickerze lub nazwie' : 'Szukaj wśród posiadanych'}
              />
              <CommandList className="max-h-40">
                <CommandEmpty>{emptyChoicesMessage(side, areCompaniesLoading)}</CommandEmpty>
                {choices.map((x) => (
                  <CommandItem
                    key={x.ticker}
                    value={`${x.ticker} ${x.name}`}
                    data-checked={x.ticker === ticker}
                    onSelect={() => setTicker(x.ticker)}
                  >
                    <span className="font-mono font-semibold">{x.ticker}</span>
                    <span className="truncate text-muted-foreground">{x.name}</span>
                    {x.hint && <span className="ml-auto text-xs text-muted-foreground tabular-nums">{x.hint}</span>}
                  </CommandItem>
                ))}
              </CommandList>
            </Command>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Data">
              <Input type="date" value={date} onChange={(event) => setDate(event.target.value)} required />
            </FormField>
            <FormField label="Ilość (szt.)">
              <Input
                type="number"
                inputMode="decimal"
                min="0.000001"
                step="any"
                value={quantity}
                onChange={(event) => setQuantity(event.target.value)}
                required
              />
            </FormField>
            <FormField label="Kurs (zł)">
              <Input
                type="number"
                inputMode="decimal"
                min="0.0001"
                step="any"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                required
              />
            </FormField>
            <FormField label="Prowizja (zł)">
              <Input
                type="number"
                inputMode="decimal"
                min="0"
                step="0.01"
                value={fee}
                onChange={(event) => setFee(event.target.value)}
                required
              />
            </FormField>
          </div>
          {addTrade.isError && (
            <p className="text-sm text-destructive">
              {isBadRequest(addTrade.error)
                ? 'Transakcja odrzucona: za mało gotówki albo akcji w tym dniu, albo nieprawidłowe wartości.'
                : 'Nie udało się zapisać transakcji. Spróbuj ponownie.'}
            </p>
          )}
          <DialogFooter>
            <Button type="submit" disabled={addTrade.isPending || !ticker}>
              Zapisz
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
