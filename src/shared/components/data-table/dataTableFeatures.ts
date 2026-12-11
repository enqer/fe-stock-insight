import {
  columnFilteringFeature,
  columnVisibilityFeature,
  createColumnHelper,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_includesString,
  globalFilteringFeature,
  metaHelper,
  rowPaginationFeature,
  rowSortingFeature,
  constructSortFn,
  sortFn_alphanumeric,
  tableFeatures,
  type ColumnDef,
  type RowData,
} from '@tanstack/react-table'

export type DataTableColumnMeta = {
  align?: 'end'
  className?: string
}

const polishCollator = new Intl.Collator('pl', { numeric: true })

const polishSort = constructSortFn({
  ...sortFn_alphanumeric,
  sort: (x, y) => polishCollator.compare(String(x), String(y)),
})

export const dataTableFeatures = tableFeatures({
  rowSortingFeature,
  columnFilteringFeature,
  columnVisibilityFeature,
  globalFilteringFeature,
  rowPaginationFeature,
  sortedRowModel: createSortedRowModel(),
  filteredRowModel: createFilteredRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  sortFns: { alphanumeric: polishSort, text: polishSort },
  filterFns: { includesString: filterFn_includesString },
  columnMeta: metaHelper<DataTableColumnMeta>(),
})

export type DataTableColumn<TData extends RowData> = ColumnDef<typeof dataTableFeatures, TData, any>

export const createDataTableColumnHelper = <TData extends RowData>() =>
  createColumnHelper<typeof dataTableFeatures, TData>()
