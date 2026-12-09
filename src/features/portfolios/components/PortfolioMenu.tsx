import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react'

import { Button } from '@/shared/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/shared/components/ui/dropdown-menu'
import { paths } from '@/shared/config/paths'
import { useDeletePortfolio } from '../hooks/useDeletePortfolio'
import { RenamePortfolioDialog } from './RenamePortfolioDialog'

type PortfolioMenuProps = {
  portfolioId: string
  name: string
}

export function PortfolioMenu({ portfolioId, name }: PortfolioMenuProps) {
  const navigate = useNavigate()
  const [isRenaming, setIsRenaming] = useState(false)
  const { mutate: deletePortfolio } = useDeletePortfolio(portfolioId)

  const confirmDelete = () => {
    if (!window.confirm(`Usunąć portfel „${name}”? Zniknie z listy razem z historią transakcji.`)) return
    deletePortfolio(undefined, {
      onSuccess: () => navigate(paths.portfolios.root, { replace: true }),
      onError: () => window.alert('Nie udało się usunąć portfela. Spróbuj ponownie.'),
    })
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="outline" size="icon" aria-label="Więcej akcji portfela" />}>
          <MoreHorizontal />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => setIsRenaming(true)}>
            <Pencil />
            Zmień nazwę
          </DropdownMenuItem>
          <DropdownMenuItem variant="destructive" onClick={confirmDelete}>
            <Trash2 />
            Usuń portfel
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      {isRenaming && (
        <RenamePortfolioDialog portfolioId={portfolioId} currentName={name} onClose={() => setIsRenaming(false)} />
      )}
    </>
  )
}
