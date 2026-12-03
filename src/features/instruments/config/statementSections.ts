import type { FinancialProfile } from '@/api/instruments/models'

export type StatementSection = { title: string; rows: { key: string; label: string; nested?: boolean }[] }

const STANDARD_SECTIONS: StatementSection[] = [
  {
    title: 'Rachunek zysków i strat',
    rows: [
      { key: 'revenue', label: 'Przychody' },
      { key: 'grossProfitOnSales', label: 'Zysk brutto na sprzedaży' },
      { key: 'sellingExpenses', label: 'Koszty sprzedaży' },
      { key: 'generalAndAdministrativeExpenses', label: 'Koszty ogólnego zarządu' },
      { key: 'profitOnSales', label: 'Zysk ze sprzedaży' },
      { key: 'otherOperatingIncome', label: 'Pozostałe przychody operacyjne' },
      { key: 'otherOperatingExpenses', label: 'Pozostałe koszty operacyjne' },
      { key: 'ebit', label: 'Zysk operacyjny' },
      { key: 'financialIncome', label: 'Przychody finansowe' },
      { key: 'financialExpenses', label: 'Koszty finansowe' },
      { key: 'profitBeforeTax', label: 'Zysk brutto' },
      { key: 'discontinuedOperations', label: 'Zysk z działalności zaniechanej' },
      { key: 'netProfit', label: 'Zysk netto' },
      { key: 'ebitda', label: 'EBITDA' },
    ],
  },
  {
    title: 'Przepływy pieniężne',
    rows: [
      { key: 'operatingCashFlow', label: 'Przepływy operacyjne' },
      { key: 'depreciation', label: 'Amortyzacja', nested: true },
      { key: 'investingCashFlow', label: 'Przepływy inwestycyjne' },
      { key: 'capex', label: 'Capex', nested: true },
      { key: 'financingCashFlow', label: 'Przepływy finansowe' },
      { key: 'shareIssue', label: 'Emisja akcji', nested: true },
      { key: 'leasePayments', label: 'Leasingi', nested: true },
      { key: 'dividends', label: 'Dywidenda', nested: true },
      { key: 'totalCashFlow', label: 'Przepływy razem' },
    ],
  },
  {
    title: 'Bilans',
    rows: [
      { key: 'nonCurrentAssets', label: 'Aktywa trwałe' },
      { key: 'currentAssets', label: 'Aktywa obrotowe' },
      { key: 'inventories', label: 'Zapasy', nested: true },
      { key: 'tradeReceivables', label: 'Należności handlowe', nested: true },
      { key: 'otherCurrentAssets', label: 'Pozostałe aktywa obrotowe', nested: true },
      { key: 'shortTermInvestments', label: 'Inwestycje krótkoterminowe', nested: true },
      { key: 'cash', label: 'w tym gotówka', nested: true },
      { key: 'equity', label: 'Kapitał własny' },
      { key: 'shareCapital', label: 'Kapitał podstawowy', nested: true },
      { key: 'minorityInterests', label: 'Udziały niekontrolujące' },
      { key: 'nonCurrentLiabilities', label: 'Zobowiązania długoterminowe' },
      { key: 'longTermBorrowings', label: 'Kredyty i pożyczki', nested: true },
      { key: 'longTermLeaseLiabilities', label: 'Z tytułu leasingu', nested: true },
      { key: 'longTermTradePayables', label: 'Z tytułu dostaw i usług', nested: true },
      { key: 'longTermBonds', label: 'Z tytułu emisji papierów wartościowych', nested: true },
      { key: 'otherLongTermLiabilities', label: 'Inne zobowiązania długoterminowe', nested: true },
      { key: 'currentLiabilities', label: 'Zobowiązania krótkoterminowe' },
      { key: 'shortTermBorrowings', label: 'Kredyty i pożyczki', nested: true },
      { key: 'shortTermLeaseLiabilities', label: 'Z tytułu leasingu', nested: true },
      { key: 'shortTermTradePayables', label: 'Z tytułu dostaw i usług', nested: true },
      { key: 'shortTermBonds', label: 'Z tytułu emisji papierów wartościowych', nested: true },
      { key: 'otherShortTermLiabilities', label: 'Inne zobowiązania krótkoterminowe', nested: true },
      { key: 'totalAssets', label: 'Suma bilansowa' },
    ],
  },
]

const BANK_SECTIONS: StatementSection[] = [
  {
    title: 'Rachunek zysków i strat',
    rows: [
      { key: 'interestIncome', label: 'Przychody z tytułu odsetek' },
      { key: 'interestExpense', label: 'Koszty z tytułu odsetek' },
      { key: 'netInterestIncome', label: 'Wynik z tytułu odsetek' },
      { key: 'netFeeIncome', label: 'Wynik z tytułu prowizji i opłat' },
      { key: 'dividendIncome', label: 'Przychody z tytułu dywidend' },
      { key: 'tradingResult', label: 'Wynik handlowy i rewaluacja' },
      { key: 'otherFinancialInstrumentsResult', label: 'Wynik na pozostałych instrumentach finansowych' },
      { key: 'loanImpairment', label: 'Odpisy z tytułu utraty wartości kredytów' },
      { key: 'administrativeExpenses', label: 'Koszty administracyjne' },
      { key: 'otherOperatingIncome', label: 'Pozostałe przychody operacyjne' },
      { key: 'otherOperatingExpenses', label: 'Pozostałe koszty operacyjne' },
      { key: 'operatingProfit', label: 'Zysk operacyjny' },
      { key: 'shareOfAssociatesProfit', label: 'Udział w zyskach jednostek podporządkowanych' },
      { key: 'profitBeforeTax', label: 'Zysk brutto' },
      { key: 'discontinuedOperations', label: 'Zysk z działalności zaniechanej' },
      { key: 'netProfit', label: 'Zysk netto' },
    ],
  },
  {
    title: 'Przepływy pieniężne',
    rows: [
      { key: 'operatingCashFlow', label: 'Przepływy z działalności operacyjnej' },
      { key: 'depreciation', label: 'Amortyzacja', nested: true },
      { key: 'capex', label: 'Capex' },
      { key: 'shareIssue', label: 'Emisja akcji' },
      { key: 'dividends', label: 'Dywidenda' },
    ],
  },
  {
    title: 'Bilans',
    rows: [
      { key: 'customerLoans', label: 'Należności od klientów' },
      { key: 'customerDeposits', label: 'Zobowiązania wobec klientów' },
      { key: 'equity', label: 'Kapitał własny' },
      { key: 'minorityInterests', label: 'Udziały niekontrolujące' },
      { key: 'totalAssets', label: 'Aktywa razem' },
    ],
  },
]

export const statementSections = (profile: FinancialProfile): StatementSection[] => [
  { title: 'Akcje', rows: [{ key: 'shares', label: 'Liczba akcji (szt.)' }] },
  ...(profile === 'Bank' ? BANK_SECTIONS : STANDARD_SECTIONS),
]
