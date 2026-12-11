import type { GateReason } from '@/api/screener/models'

export const GATE_REASON_LABEL: Record<GateReason, string> = {
  Passed: 'Przechodzi',
  NoWacc: 'Brak WACC',
  Direction: 'Kierunek < 2/3',
  RoicNotAboveWacc: 'ROIC ≤ WACC',
  RoiicBelowWacc: 'ROIIC < WACC',
  Dilution: 'Rozwodnienie',
  EarningsAnomaly: 'Anomalia zysku',
  OutsideUniverse: 'Poza uniwersum',
}

export const GATE_REASON_DESCRIPTION: Record<GateReason, string> = {
  Passed:
    'Spełnia wszystkie warunki bramki wejścia: jest koszt kapitału, kierunek co najmniej 2/3, ROIC powyżej WACC, ROIIC nie niższy niż WACC (przy za krótkiej historii pomijany), bez rozwodnienia i anomalii zysku.',
  NoWacc: 'Nie da się policzyć kosztu kapitału (WACC), więc nie ma progu, z którym porównać zwrot.',
  Direction:
    'Spełnione mniej niż 2 z 3 warunków (ostatnie 12 miesięcy wobec poprzednich 12): przychody rosną, marża na sprzedaży nie spada o więcej niż 0,5 pp, zysk netto rośnie co najmniej tak szybko jak przychody. Także brak danych albo strata rok wcześniej.',
  RoicNotAboveWacc: 'Zwrot z zainwestowanego kapitału (ROIC) nie przewyższa kosztu kapitału (WACC) albo brak ROIC.',
  RoiicBelowWacc:
    'Zwrot z przyrostu kapitału (ROIIC) niższy niż koszt kapitału: nowe inwestycje nie zarabiają na siebie.',
  Dilution: 'Liczba akcji wzrosła w ciągu roku o ponad 5%.',
  EarningsAnomaly: 'ROIC ponad 3 razy wyższy od znormalizowanego: zysk podbity jednorazowo.',
  OutsideUniverse: 'Spółka poza uniwersum modelu na tę datę.',
}

export const OUTSIDE_MODEL_DESCRIPTION =
  'Algorytm jej nie ocenia: firmy finansowe (banki, ubezpieczyciele, domy maklerskie, TFI, fundusze i wehikuły inwestycyjne, windykacja i faktoring) są poza zakresem modelu, a pozostałe odpadły przy kontroli danych: brak sprawozdań albo za krótka lub niespójna ich historia.'
