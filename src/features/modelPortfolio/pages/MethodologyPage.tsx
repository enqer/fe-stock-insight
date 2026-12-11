import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

import { PageHeader } from '@/shared/components/PageHeader'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui/card'
import { paths } from '@/shared/config/paths'

const GATE_CONDITIONS = [
  { condition: 'Koszt kapitału (WACC) policzony', rejects: 'Spółkę bez WACC — nie ma progu, z którym porównać zwrot.' },
  {
    condition: 'Kierunek: co najmniej 2 z 3',
    rejects:
      'Spółkę, w której (12 miesięcy wobec poprzednich 12) mniej niż dwa z trzech warunków są spełnione: przychody rosną, marża na sprzedaży nie spada o więcej niż 0,5 pp, zysk netto rośnie co najmniej tak szybko jak przychody.',
  },
  {
    condition: 'ROIC powyżej WACC',
    rejects:
      'Spółkę, która nie zarabia na zainwestowanym kapitale więcej, niż ten kapitał kosztuje. Mianownik ROIC to średnia kapitału z bieżącego kwartału i sprzed roku.',
  },
  {
    condition: 'ROIIC nie niższy niż WACC',
    rejects:
      'Spółkę, której nowy kapitał zarabia mniej, niż kosztuje. Przy za krótkiej historii warunek jest pomijany.',
  },
  { condition: 'Rozwodnienie do 5% rocznie', rejects: 'Spółkę, której liczba akcji wzrosła w ciągu roku o ponad 5%.' },
  {
    condition: 'ROIC do 3× znormalizowanego',
    rejects: 'Spółkę, której zysk jest podbity jednorazowo w porównaniu z typowym poziomem w cyklu.',
  },
]

function Section({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent className="text-sm leading-6">{children}</CardContent>
    </Card>
  )
}

export function MethodologyPage() {
  return (
    <>
      <PageHeader title="Metodyka" description="Jak algorytm wybiera spółki do portfela modelowego" />
      <div className="grid max-w-4xl gap-4">
        <Section title="Idea">
          <p>
            Algorytm wybiera spółki, które już dziś zarabiają na kapitale więcej, niż ten kapitał kosztuje, i nie
            pogarszają się. Opiera się wyłącznie na sprawozdaniach finansowych i niczego nie prognozuje: porównuje zwrot
            z zainwestowanego kapitału (ROIC) z kosztem tego kapitału (WACC).
          </p>
          <p className="mt-2">
            Cena akcji nie wchodzi do decyzji. To wynik pomiaru, a nie założenie: żaden ze sprawdzonych wariantów z
            wyceną w selekcji nie poprawił wyniku w sposób odporny.
          </p>
        </Section>

        <Section title="Dane">
          <ul className="grid list-disc gap-1.5 pl-5">
            <li>Spółki z GPW z co najmniej ośmioma kwartałami sprawozdań, które przeszły kontrolę jakości danych.</li>
            <li>
              Poza modelem są banki, ubezpieczyciele, domy maklerskie, TFI, fundusze i wehikuły inwestycyjne oraz firmy
              windykacyjne — zwrot z zainwestowanego kapitału nie opisuje ich biznesu.
            </li>
            <li>
              Liczą się tylko dane znane w dniu decyzji: raport wchodzi od daty publikacji, a jego korekta od dnia, w
              którym została pobrana.
            </li>
            <li>Stopa wolna od ryzyka to stopa referencyjna NBP obowiązująca w dniu decyzji.</li>
          </ul>
        </Section>

        <Section
          title="Bramka wejścia"
          description="Spółka musi spełnić wszystkie warunki. Powodem odrzucenia jest pierwszy niespełniony — w tej kolejności."
        >
          <ol className="grid gap-3">
            {GATE_CONDITIONS.map((x, i) => (
              <li key={x.condition} className="grid grid-cols-[1.5rem_1fr] gap-x-2">
                <span className="text-muted-foreground tabular-nums">{i + 1}.</span>
                <div>
                  <b className="font-medium">{x.condition}</b>
                  <p className="text-muted-foreground">Odrzuca: {x.rejects}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="Koszt kapitału (WACC)">
          <ul className="grid list-disc gap-1.5 pl-5">
            <li>Koszt kapitału własnego = stopa wolna od ryzyka + beta × premia za ryzyko rynkowe 5,5%.</li>
            <li>
              Beta z regresji zwrotów spółki względem mWIG40TR z ostatnich pięciu lat, w granicach 0,3–2,5. Z bety usuwa
              się wpływ zadłużenia z okresu regresji, a do WACC przelicza ją na zadłużenie bieżące — inaczej dług
              obniżałby koszt kapitału za darmo. Przy za krótkiej historii kursów przyjmuje się 1,0.
            </li>
            <li>
              Koszt długu to koszty finansowe wobec średniego długu; gdy wychodzi niewiarygodnie, stopa wolna od ryzyka
              + 3 pp. Tarcza podatkowa 19%.
            </li>
            <li>Wagi długu i kapitału własnego z bilansu.</li>
          </ul>
        </Section>

        <Section title="Portfel modelowy">
          <ul className="grid list-disc gap-1.5 pl-5">
            <li>
              Decyzje 15 lutego, maja, sierpnia i listopada; transakcje po pierwszym zamknięciu sesji nie wcześniejszym
              niż data decyzji.
            </li>
            <li>Spółka, która przestaje przechodzić bramkę albo wypada z uniwersum, jest sprzedawana.</li>
            <li>
              Wolne miejsca, do 12 spółek, wypełnia ranking spółek przechodzących bramkę: średnia percentyli zapasu ROIC
              nad WACC, ROIIC i konwersji gotówki. Kupowana jest tylko spółka z kursem nie starszym niż 90 dni.
              Trzymanych spółek nie wymienia się na wyżej ocenione.
            </li>
            <li>Wagi równe; pozycję odchyloną o ponad 25% od wagi docelowej wyrównuje się przy decyzji.</li>
            <li>Koszt transakcji 39 pb na każdą stronę, bez podatku.</li>
          </ul>
          <p className="mt-3">
            Wynik na danych historycznych i zastrzeżenia do niego:{' '}
            <Link to={paths.modelPortfolio.backtest} className="underline underline-offset-2">
              Backtest
            </Link>
            .
          </p>
        </Section>
      </div>
    </>
  )
}
