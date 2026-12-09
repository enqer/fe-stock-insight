import { useState, type FormEvent } from 'react'

import { isBadRequest } from '@/api/client'
import type { CashFlowDirection } from '@/api/portfolios/models'
import { Button } from '@/shared/components/ui/button'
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
import { useAddCashFlow } from '../hooks/useAddCashFlow'
import { todayIsoDate } from '../utils/todayIsoDate'
import { FormField } from './FormField'

const DIRECTION_LABEL: Record<CashFlowDirection, string> = { Deposit: 'Wpłata', Withdrawal: 'Wypłata' }

export function CashFlowDialog({ portfolioId }: { portfolioId: string }) {
  const [isOpen, setIsOpen] = useState(false)
  const [direction, setDirection] = useState<CashFlowDirection>('Deposit')
  const [date, setDate] = useState(todayIsoDate)
  const [amount, setAmount] = useState('')
  const addCashFlow = useAddCashFlow(portfolioId)

  const changeOpen = (open: boolean) => {
    setIsOpen(open)
    addCashFlow.reset()
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    addCashFlow.mutate(
      { direction, date, amount: Number(amount) },
      {
        onSuccess: () => {
          setAmount('')
          setIsOpen(false)
        },
      },
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={changeOpen}>
      <DialogTrigger render={<Button variant="outline" />}>Wpłata / wypłata</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Wpłata lub wypłata</DialogTitle>
          <DialogDescription>Ruch gotówki w portfelu, w złotych.</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="grid gap-3">
          <FormField label="Operacja">
            <Select value={direction} onValueChange={(value) => setDirection(value ?? 'Deposit')}>
              <SelectTrigger className="w-full">
                <SelectValue>{(value: CashFlowDirection) => DIRECTION_LABEL[value]}</SelectValue>
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Deposit">{DIRECTION_LABEL.Deposit}</SelectItem>
                <SelectItem value="Withdrawal">{DIRECTION_LABEL.Withdrawal}</SelectItem>
              </SelectContent>
            </Select>
          </FormField>
          <FormField label="Data">
            <Input type="date" value={date} onChange={(event) => setDate(event.target.value)} required />
          </FormField>
          <FormField label="Kwota (zł)">
            <Input
              type="number"
              inputMode="decimal"
              min="0.01"
              step="0.01"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              required
            />
          </FormField>
          {addCashFlow.isError && (
            <p className="text-sm text-destructive">
              {isBadRequest(addCashFlow.error)
                ? 'Operacja odrzucona: wypłata przekroczyłaby gotówkę dostępną w tym dniu albo kwota jest nieprawidłowa.'
                : 'Nie udało się zapisać operacji. Spróbuj ponownie.'}
            </p>
          )}
          <DialogFooter>
            <Button type="submit" disabled={addCashFlow.isPending}>
              Zapisz
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
