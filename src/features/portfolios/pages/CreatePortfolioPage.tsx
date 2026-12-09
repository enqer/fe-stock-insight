import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'

import { isBadRequest } from '@/api/client'
import { PageHeader } from '@/shared/components/PageHeader'
import { Button } from '@/shared/components/ui/button'
import { Card, CardContent } from '@/shared/components/ui/card'
import { Input } from '@/shared/components/ui/input'
import { paths } from '@/shared/config/paths'
import { MAX_PORTFOLIO_NAME_LENGTH } from '../config/portfolioName'
import { FormField } from '../components/FormField'
import { useCreatePortfolio } from '../hooks/useCreatePortfolio'

export function CreatePortfolioPage() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const createPortfolio = useCreatePortfolio()

  const submit = (event: FormEvent) => {
    event.preventDefault()
    createPortfolio.mutate(name, { onSuccess: ({ id }) => navigate(paths.portfolios.detail(id)) })
  }

  return (
    <>
      <PageHeader
        title="Nowy portfel"
        description="Portfel to księga Twoich wpłat, wypłat i transakcji na akcjach z GPW."
      />
      <Card className="max-w-md">
        <CardContent>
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
            {createPortfolio.isError && (
              <p className="text-sm text-destructive">
                {isBadRequest(createPortfolio.error)
                  ? 'Podaj nazwę portfela.'
                  : 'Nie udało się utworzyć portfela. Spróbuj ponownie.'}
              </p>
            )}
            <Button type="submit" disabled={createPortfolio.isPending} className="justify-self-start">
              Utwórz portfel
            </Button>
          </form>
        </CardContent>
      </Card>
    </>
  )
}
