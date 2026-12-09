import { useState, type FormEvent } from 'react'

import { isBadRequest } from '@/api/client'
import { Button } from '@/shared/components/ui/button'
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/shared/components/ui/dialog'
import { Input } from '@/shared/components/ui/input'
import { MAX_PORTFOLIO_NAME_LENGTH } from '../config/portfolioName'
import { useRenamePortfolio } from '../hooks/useRenamePortfolio'
import { FormField } from './FormField'

type RenamePortfolioDialogProps = {
  portfolioId: string
  currentName: string
  onClose: () => void
}

export function RenamePortfolioDialog({ portfolioId, currentName, onClose }: RenamePortfolioDialogProps) {
  const [name, setName] = useState(currentName)
  const renamePortfolio = useRenamePortfolio(portfolioId)

  const submit = (event: FormEvent) => {
    event.preventDefault()
    renamePortfolio.mutate(name, { onSuccess: onClose })
  }

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Zmiana nazwy portfela</DialogTitle>
        </DialogHeader>
        <form onSubmit={submit} className="grid gap-3">
          <FormField label="Nazwa">
            <Input
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={MAX_PORTFOLIO_NAME_LENGTH}
              required
              autoFocus
            />
          </FormField>
          {renamePortfolio.isError && (
            <p className="text-sm text-destructive">
              {isBadRequest(renamePortfolio.error)
                ? 'Podaj nazwę portfela.'
                : 'Nie udało się zmienić nazwy. Spróbuj ponownie.'}
            </p>
          )}
          <DialogFooter>
            <Button type="submit" disabled={renamePortfolio.isPending}>
              Zapisz
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
