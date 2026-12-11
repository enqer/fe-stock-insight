import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui/card'

const CAVEATS = [
  'Obsunięcie nie jest odporne: zależnie od premii terminowej w stopie wolnej od ryzyka w pracy wahało się od −11,8% do −20,6%. Przewagę w zwrocie można cytować, przewagi w obsunięciu nie.',
  'Uniwersum to spółki notowane dziś. Spółek wycofanych z giełdy nie ma w danych, co może zawyżać wynik (obciążenie przetrwania).',
  'Część decyzji ma koszt kapitału nie w pełni z danych: przy za krótkiej historii kursów beta przyjmuje wartość zastępczą 1,0, a przy za krótkiej historii sprawozdań bramka ROIIC jest pomijana.',
  'Banki i inne instytucje finansowe są poza modelem.',
  'Kursy są skorygowane o dywidendy, więc portfel i benchmark to stopy zwrotu całkowite.',
  'Koszt transakcji 39 pb na każdą stronę, bez podatku i bez ograniczeń płynności.',
]

export function BacktestCaveats() {
  return (
    <Card className="mb-4">
      <CardHeader>
        <CardTitle>Jak czytać ten wynik</CardTitle>
        <CardDescription>Zastrzeżenia, które idą razem z liczbami powyżej</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="grid list-disc gap-x-8 gap-y-2 pl-4 text-[13px] text-muted-foreground lg:grid-cols-2">
          {CAVEATS.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
