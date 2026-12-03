import type { KeyboardEvent, ReactNode } from 'react'
import { useTable, type Header, type RowData, type SortDirection, type SortingState } from '@tanstack/react-table'
import { ArrowDown, ArrowUp, ArrowUpDown, Search } from 'lucide-react'
import { cn } from 'cn'

import { Button } from '@/shared/components/ui/button'
import { Card } from '@/shared/components/ui/card'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/shared/components/ui/input-group'
import { Skeleton } from '@/shared/components/ui/skeleton'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/components/ui/table'
import { dataTableFeatures, type DataTableColumn, type DataTableColumnMeta } from './dataTableFeatures'

type DataTableRow = RowData & { id: string }

type DataTableProps<TData extends DataTableRow> = {
  data: TData[] | undefined
  columns: DataTableColumn<TData>[]
  isLoading: boolean
  errorMessage?: string
  emptyMessage: string
  searchPlaceholder: string
  initialSorting: SortingState
  toolbar?: ReactNode
  onRowClick: (row: TData) => void
  selectedRowId?: string
}

const NO_ROWS: never[] = []
const PAGE_SIZE = 25

const ARIA_SORT: Record<SortDirection, 'ascending' | 'descending'> = { asc: 'ascending', desc: 'descending' }

export function DataTable<TData extends DataTableRow>({
  data,
  columns,
  isLoading,
  errorMessage,
  emptyMessage,
  searchPlaceholder,
  initialSorting,
  toolbar,
  onRowClick,
  selectedRowId,
}: DataTableProps<TData>) {
  const table = useTable({
    features: dataTableFeatures,
    data: data ?? NO_ROWS,
    columns,
    getRowId: (row) => row.id,
    initialState: { sorting: initialSorting, pagination: { pageIndex: 0, pageSize: PAGE_SIZE } },
  })

  if (isLoading) return <Skeleton className="h-96 rounded-lg" />
  if (errorMessage) return <Card className="p-5 text-destructive">{errorMessage}</Card>

  const rows = table.getRowModel().rows
  const pageCount = Math.max(table.getPageCount(), 1)

  const renderHeaderLabel = (header: Header<typeof dataTableFeatures, TData>) => {
    if (header.isPlaceholder) return null
    if (!header.column.getCanSort()) return <table.FlexRender header={header} />
    return (
      <button
        type="button"
        className="inline-flex items-center gap-1 hover:text-foreground"
        onClick={header.column.getToggleSortingHandler()}
      >
        <table.FlexRender header={header} />
        <SortIcon direction={header.column.getIsSorted()} />
      </button>
    )
  }

  const openRowOnEnter = (event: KeyboardEvent<HTMLTableRowElement>, row: TData) => {
    if (event.key === 'Enter' && event.target === event.currentTarget) onRowClick(row)
  }

  return (
    <Card className="px-2">
      <div className="flex gap-2">
        <InputGroup className="max-w-xs">
          <InputGroupInput
            aria-label={searchPlaceholder}
            placeholder={searchPlaceholder}
            value={table.state.globalFilter ?? ''}
            onChange={(event) => table.setGlobalFilter(event.target.value)}
          />
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
        </InputGroup>
        {toolbar}
      </div>

      <Table>
        <TableHeader>
          {table.getHeaderGroups().map((x) => (
            <TableRow key={x.id}>
              {x.headers.map((y) => {
                const sortDirection = y.column.getIsSorted()
                return (
                  <TableHead
                    key={y.id}
                    className={columnClass(y.column.columnDef.meta)}
                    aria-sort={sortDirection ? ARIA_SORT[sortDirection] : undefined}
                  >
                    {renderHeaderLabel(y)}
                  </TableHead>
                )
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {rows.length === 0 ? (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center text-muted-foreground">
                {emptyMessage}
              </TableCell>
            </TableRow>
          ) : (
            rows.map((x) => (
              <TableRow
                key={x.id}
                data-state={x.id === selectedRowId ? 'selected' : undefined}
                aria-selected={selectedRowId === undefined ? undefined : x.id === selectedRowId}
                className="cursor-pointer"
                tabIndex={0}
                onClick={() => onRowClick(x.original)}
                onKeyDown={(event) => openRowOnEnter(event, x.original)}
              >
                {x.getAllCells().map((y) => (
                  <TableCell key={y.id} className={columnClass(y.column.columnDef.meta)}>
                    <table.FlexRender cell={y} />
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      <div className="flex items-center justify-between px-2 pb-2 text-sm text-muted-foreground">
        <span>Pozycji: {table.getPrePaginatedRowModel().rows.length}</span>
        <div className="flex items-center gap-2">
          <span>
            Strona {table.state.pagination.pageIndex + 1} z {pageCount}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Poprzednia
          </Button>
          <Button variant="outline" size="sm" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
            Następna
          </Button>
        </div>
      </div>
    </Card>
  )
}

function columnClass(meta: DataTableColumnMeta | undefined) {
  return cn(meta?.align === 'end' && 'text-right', meta?.className)
}

function SortIcon({ direction }: { direction: false | SortDirection }) {
  if (direction === 'asc') return <ArrowUp className="size-3.5" />
  if (direction === 'desc') return <ArrowDown className="size-3.5" />
  return <ArrowUpDown className="size-3.5 opacity-50" />
}
