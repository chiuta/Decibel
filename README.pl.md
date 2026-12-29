# Decibel

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.3.3 · **Ostatnia aktualizacja:** 22.11.2026

**Status:** stabilna · **Offline:** pełny

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Miernik poziomu dźwięku, analizator widma i orientacyjny test słuchu w jednym pliku HTML. Mierzy poziom dźwięku w czasie rzeczywistym z korekcjami A, C i Z (IEC 61672, filtry IIR), stałymi czasowymi Fast/Slow, LAeq w wybranym przedziale, Lmax/Lmin, L10/L50/L90, histogramem, SEL oraz dawką hałasu względem wybranego limitu. Wyświetla widmo w pasmach tercjowych i oktawowych (20 Hz–20 kHz) oraz liniowe FFT, z częstotliwością szczytową i spektrogramem. Zawiera kalibrację z przesunięciem w dB, generator szumu różowego/białego i sinusoidy 1 kHz, osobny test audiometryczny oraz lokalny dziennik sesji. Uzupełnia aplikacje dźwiękowe FrequencyLaboratory, generator-frecvente, Aurora, CalmWaves i ASMR.

![screenshot](screenshot.en.png)

**Aplikacja online:** https://chiuta.github.io/apps/Decibel/

## Jak używać

1. **Pomiar:** naciśnij „Pornește microfonul” (Włącz mikrofon; przeglądarka poprosi o zgodę), wybierz korekcję i stałą czasową. „Marchează eveniment” (Oznacz zdarzenie, lub klawisz M) umieszcza znacznik na wykresie. „Analizează fișier audio…” (Analizuj plik audio…) i „Încarcă exemplu” (Wczytaj przykład) używają tego samego silnika, bez mikrofonu.
2. **Kalibracja:** bez kalibracji wartości są w dBFS (nie w dB SPL). Wpisz ręczne przesunięcie lub skorzystaj z kreatora: mierzy on przez 10 s kalibrator lub wzorcowy miernik poziomu dźwięku, a Ty wpisujesz poziom odniesienia. Przesunięcie jest zapisywane dla każdego profilu (mikrofon i przeglądarka) i stosowane wstecznie.
3. **Widmo:** pasma tercjowe lub oktawowe, liniowe FFT (okno Hanna), szczyt z interpolacją paraboliczną, spektrogram; krzywe NR tylko dla wartości skalibrowanych.
4. **Audiogram:** tony czyste 250 Hz–8 kHz, uproszczona metoda Hughsona–Westlake’a. Bez kalibracji słuchawek względem miernika poziomu dźwięku wynik jest jedynie progiem względnym, a nie dB HL.
5. **Dziennik:** sesje (data, czas trwania, LAeq, Lmax, miejsce) są zapisywane lokalnie; eksport do CSV, JSON, `.fff.json` i drukowanie (PDF z okna drukowania). Przycisk „Șterge tot” (Usuń wszystko) usuwa wszystkie dane lokalne.
6. **Mapa (nowość w wersji 2.0):** zapisane sesje są grupowane według miejsca wpisanego w Pomiarze (pole podpowiada już użyte miejsca; wielkość liter i nadmiarowe spacje są ignorowane). Każde miejsce pokazuje liczbę sesji, łączny czas, LAeq (średnia energetyczna ważona czasem trwania), szczyt (najwyższe LAFmax) i tło (najniższe L90), z paskiem względnym, podsumowaniem najgłośniejszego/najcichszego i listą sesji. Mapę można wyeksportować do CSV lub wydrukować jako raport (PDF). Miejsca nieskalibrowane (dBFS) i skalibrowane (dB SPL) są przechowywane osobno. Mapa pozostaje osobista, orientacyjna i niecertyfikowana.

## Czego NIE robi, oraz ograniczenia

- **To nie jest certyfikowany miernik poziomu dźwięku.** Mikrofony telefonów/laptopów nie są kalibrowane, mają nierówną charakterystykę częstotliwościową i kompresję oraz ulegają nasyceniu powyżej ~90–100 dB. Pomiary NIE mają mocy prawnej i NIE zastępują oceny narażenia na hałas wymaganej przepisami bhp; sprawdź obowiązujące prawo.
- Dawka wykorzystuje limity orientacyjne (NIOSH 85 dB(A)/8 h ze współczynnikiem wymiany 3 dB, zalecenia UE 80/85/87 dB(A) z dyrektywy 2003/10/WE lub własne wartości); żadne wartości prawne nie są wymyślane.
- Wyświetlana niepewność jest orientacyjna (±3/±4/±5 dB w zależności od metody kalibracji, z +5 dB poza zakresem 35–90 dB).
- Sprawdzenie filtrów względem tolerancji klasy 2 dotyczy wyłącznie filtrów; tabele i tolerancje przepisano z pamięci i mogą zawierać drobne błędy. Powyżej ~8 kHz filtry dwuliniowe odbiegają od kształtu analogowego.
- Lmax/Lmin/L10/L50/L90 pomijają pierwsze 0,5 s (Fast) lub 3 s (Slow). Sesje krótsze niż 5 s nie są zapisywane automatycznie.
- Brak krzywych NC (niewiarygodne wartości); NR opiera się na współczynnikach ISO R 1996, przepisanych z pamięci.
- **Audiogram nie jest badaniem medycznym** i nie daje żadnej interpretacji klinicznej. Domyślne wartości RETSPL (TDH-39) są edytowalne i zostały przepisane z pamięci. W razie problemów ze słuchem skonsultuj się z laryngologiem lub audiologiem.
- Tryb pliku używa pierwszego kanału, do 60 minut. Zaszyfrowane pakiety nie są akceptowane.
- Przeglądarka może zignorować wyłączenie AGC/usuwania echa/tłumienia szumów; aplikacja sprawdza to i ostrzega.

## Prywatność

Działa lokalnie i niczego nie wysyła. Dźwięk nie jest nagrywany i nie opuszcza strony; jest przetwarzany w czasie rzeczywistym. Ustawienia, profile kalibracji i dziennik są przechowywane wyłącznie w `localStorage` (prefiks `fff.decibel.`) w Twojej przeglądarce.

## Obsługiwane formaty

Pliki audio: WAV PCM 8/16/24/32 bity i float 32/64 (własny parser), inne formaty przez dekoder przeglądarki. Import/eksport: `.fff.json`; eksport CSV i JSON.

## Informacje techniczne

- Jeden `index.html`, bez zewnętrznych bibliotek, bez sieci. Standardowa ścisła CSP (`default-src 'none'`, skrypt z hashem SHA-256 przeliczonym za pomocą `fff-kit/lib/csp.mjs`, `connect-src 'none'`); nie były potrzebne żadne modyfikacje CSP.
- Poziom: dBFS RMS (sinusoida pełnej skali = −3,01 dBFS); SPL = dBFS + przesunięcie, stosowane przy wyświetlaniu.
- Korekcje: filtry biquad dwuliniowe z biegunów IEC 61672, znormalizowane do 0 dB przy 1 kHz. Czas: wykładnicze uśrednianie kwadratów (125 ms / 1 s).
- Widmo: własne FFT radix-2, pasma IEC 61260 o podstawie 10. Mikrofon: `getUserMedia` + `ScriptProcessorNode` (AudioWorklet pominięto z powodu CSP).
- Testy: `node tests/test.mjs` (Playwright, mikrofon symulowany wygenerowanymi plikami WAV: sinusoida 1 kHz, szum różowy, impulsy; axe, przepełnienie przy 360×740 i 1280×800, klawiatura).

## Strony trzecie

Brak bibliotek i zasobów stron trzecich.

## Tłumaczenia

Językiem domyślnym jest rumuński. Tłumaczenia na francuski, włoski, hiszpański, portugalski, węgierski i niemiecki są automatyczne i nie zostały sprawdzone przez native speakerów.

## Licencja

Licencja: MIT — zob. plik `LICENSE` w katalogu głównym repozytorium

## Historia

- 2.1.0 — 2026-10-31: scalono z główną linią (2.0.0): karta osobistej mapy hałasu, moduły współdzielonego zestawu do przechowywania; zachowuje objaśnienie A / C / Z z wersji 1.0.1.
- 1.0.1 — 2026-10-27: objaśnienie korekcji A / C / Z prostym językiem w karcie Pomiar (8 języków); do README dodano wiersze Status i Offline; dodano CHANGELOG.md. Uwagi z przeglądu już uwzględnione w wersji 1.0.0 (kreator kalibracji z wzorcowym miernikiem poziomu dźwięku, eksportowalny dziennik sesji, ostrzeżenie „nie jest skalibrowanym miernikiem poziomu dźwięku”) pozostawiono bez zmian.
- 1.0.0 — 2026-10-14: pierwsza wersja
