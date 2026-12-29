# Decibel

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.3.3 · **Naposledy aktualizováno:** 22. 11. 2026

**Stav:** stabilní · **Offline:** úplně

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Hlukoměr, spektrální analyzátor a orientační test sluchu v jediném souboru HTML. V reálném čase měří hladinu hluku s frekvenčními váhami A, C a Z (IEC 61672, filtry IIR), časovými konstantami Fast/Slow, LAeq za zvolený interval, Lmax/Lmin, L10/L50/L90, histogram, SEL a hlukovou dávku vůči zvolenému limitu. Zobrazuje spektrum v třetinooktávových a oktávových pásmech (20 Hz–20 kHz) a lineární FFT s kmitočtem špičky a spektrogramem. Zahrnuje kalibraci pomocí posunu v dB, generátor růžového/bílého šumu a sinusovky 1 kHz, samostatný audiometrický test a místní záznam relací. Doplňuje zvukové aplikace FrequencyLaboratory, generator-frecvente, Aurora, CalmWaves a ASMR.

![screenshot](screenshot.en.png)

**Živá aplikace:** https://chiuta.github.io/apps/Decibel/

## Jak používat

1. **Měření:** stiskněte „Pornește microfonul“ (Spustit mikrofon; prohlížeč požádá o povolení), zvolte váhu a časovou konstantu. „Marchează eveniment“ (Označit událost, nebo klávesa M) umístí do grafu značku. „Analizează fișier audio…“ (Analyzovat zvukový soubor…) a „Încarcă exemplu“ (Načíst příklad) používají stejný engine, bez mikrofonu.
2. **Kalibrace:** bez kalibrace jsou hodnoty v dBFS (nikoli dB SPL). Zadejte ruční posun nebo použijte průvodce: po dobu 10 s měří kalibrátor nebo referenční hlukoměr a vy zadáte referenční hladinu. Posun se ukládá pro každý profil (mikrofon a prohlížeč) a uplatňuje se zpětně.
3. **Spektrum:** třetinooktávová nebo oktávová pásma, lineární FFT (okno Hann), špička s parabolickou interpolací, spektrogram; křivky NR jen pro kalibrované hodnoty.
4. **Audiogram:** čisté tóny 250 Hz–8 kHz, zjednodušená metoda Hughson–Westlake. Bez kalibrace sluchátek vůči hlukoměru je výsledek pouze relativním prahem, nikoli dB HL.
5. **Záznam:** relace (datum, trvání, LAeq, Lmax, místo) se ukládají lokálně; export do CSV, JSON, `.fff.json` a tisk (PDF z tiskového dialogu). Tlačítko „Șterge tot“ (Smazat vše) smaže všechna lokální data.
6. **Mapa (novinka ve verzi 2.0):** uložené relace se seskupují podle místa zadaného v Měření (pole nabízí již použitá místa; velikost písmen a nadbytečné mezery se ignorují). U každého místa se zobrazí počet relací, celkový čas, LAeq (energetický průměr vážený dobou trvání), špička (nejvyšší LAFmax) a pozadí (nejnižší L90), s relativním sloupcem, souhrnem nejhlučnějšího/nejtišího a seznamem relací. Mapu lze exportovat do CSV nebo vytisknout jako zprávu (PDF). Nekalibrovaná (dBFS) a kalibrovaná (dB SPL) místa se udržují odděleně. Mapa zůstává osobní, orientační a necertifikovaná.

## Co NEDĚLÁ, a omezení

- **Není to certifikovaný hlukoměr.** Mikrofony telefonů/notebooků nejsou kalibrované, mají nerovnoměrnou kmitočtovou charakteristiku a kompresi a nad ~90–100 dB se přebuzují. Měření NEJSOU právně platná a NENAHRAZUJÍ hodnocení expozice hluku vyžadované předpisy o bezpečnosti práce; ověřte si platnou legislativu.
- Dávka používá orientační limity (NIOSH 85 dB(A)/8 h s výměnným poměrem 3 dB, doporučení EU 80/85/87 dB(A) ze směrnice 2003/10/ES, nebo vlastní hodnoty); žádné právní hodnoty nejsou vymýšleny.
- Zobrazená nejistota je orientační (±3/±4/±5 dB podle způsobu kalibrace, s +5 dB mimo rozsah 35–90 dB).
- Kontrola filtrů vůči tolerancím třídy 2 se provádí pouze pro filtry; tabulky a tolerance byly přepsány zpaměti a mohou obsahovat drobné chyby. Nad ~8 kHz se bilineární filtry odchylují od analogového tvaru.
- Lmax/Lmin/L10/L50/L90 vylučují prvních 0,5 s (Fast) nebo 3 s (Slow). Relace kratší než 5 s se automaticky neukládají.
- Žádné křivky NC (nespolehlivé hodnoty); NR vychází z koeficientů ISO R 1996, přepsaných zpaměti.
- **Audiogram není lékařské vyšetření** a neposkytuje žádnou klinickou interpretaci. Výchozí hodnoty RETSPL (TDH-39) jsou upravitelné a byly přepsány zpaměti. Při potížích se sluchem se obraťte na ORL lékaře nebo audiologa.
- Režim souboru používá první kanál, nejvýše 60 minut. Šifrované balíčky se nepřijímají.
- Prohlížeč může ignorovat vypnutí AGC/potlačení ozvěny/potlačení šumu; aplikace to kontroluje a upozorňuje.

## Soukromí

Běží lokálně a nic neodesílá. Zvuk se nenahrává a neopouští stránku; zpracovává se v reálném čase. Nastavení, kalibrační profily a záznam se uchovávají pouze v `localStorage` (prefix `fff.decibel.`) ve vašem prohlížeči.

## Podporované formáty

Zvukové soubory: WAV PCM 8/16/24/32 bitů a float 32/64 (vlastní parser), jiné formáty prostřednictvím dekodéru prohlížeče. Import/export: `.fff.json`; export do CSV a JSON.

## Technické informace

- Jediný `index.html`, bez externích knihoven, bez sítě. Standardní přísná CSP (`default-src 'none'`, skript s hashem SHA-256 přepočítaným pomocí `fff-kit/lib/csp.mjs`, `connect-src 'none'`); nebyly potřeba žádné úpravy CSP.
- Hladina: dBFS RMS (sinusovka na plnou škálu = −3,01 dBFS); SPL = dBFS + posun, uplatněný při zobrazení.
- Váhy: bilineární biquady z pólů IEC 61672, normalizované na 0 dB při 1 kHz. Čas: exponenciální průměrování druhých mocnin (125 ms / 1 s).
- Spektrum: vlastní FFT radix-2, pásma IEC 61260 o základu 10. Mikrofon: `getUserMedia` + `ScriptProcessorNode` (AudioWorklet se kvůli CSP nepoužívá).
- Testy: `node tests/test.mjs` (Playwright, mikrofon simulovaný generovanými soubory WAV: sinusovka 1 kHz, růžový šum, impulsy; axe, přetečení při 360×740 a 1280×800, klávesnice).

## Třetí strany

Žádná knihovna ani zdroj třetích stran.

## Překlady

Výchozím jazykem je rumunština. Překlady do francouzštiny, italštiny, španělštiny, portugalštiny, maďarštiny a němčiny jsou automatické a rodilí mluvčí je neověřili.

## Licence

Licence: MIT — viz soubor `LICENSE` v kořenovém adresáři repozitáře

## Historie

- 2.1.0 — 2026-10-31: sloučeno s hlavní řadou (2.0.0): karta osobní mapy hluku, moduly sdílené sady pro úložiště; zachovává vysvětlení A / C / Z z verze 1.0.1.
- 1.0.1 — 2026-10-27: vysvětlení vah A / C / Z srozumitelným jazykem na kartě Měření (8 jazyků); do README přidány řádky Stav a Offline; přidán CHANGELOG.md. Body revize již pokryté ve verzi 1.0.0 (kalibrační průvodce s referenčním hlukoměrem, exportovatelný záznam relací, upozornění „není kalibrovaný hlukoměr“) zůstaly beze změny.
- 1.0.0 — 2026-10-14: první verze
