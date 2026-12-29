# Decibel

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.3.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná · **Offline:** úplne

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Zvukomer, analyzátor spektra a orientačný test sluchu v jedinom súbore HTML. Meria hladinu zvuku v reálnom čase s frekvenčnými váhami A, C a Z (IEC 61672, filtre IIR), časovými konštantami Fast/Slow, LAeq za zvolený interval, Lmax/Lmin, L10/L50/L90, histogramom, SEL a hlukovou dávkou voči zvolenému limitu. Zobrazuje spektrum v 1/3-oktávových a 1/1-oktávových pásmach (20 Hz–20 kHz) a lineárne FFT, s vrcholovou frekvenciou a spektrogramom. Obsahuje kalibráciu s posunom v dB, generátor ružového/bieleho šumu a sínusovky 1 kHz, samostatný audiometrický test a lokálny denník relácií. Dopĺňa zvukové aplikácie FrequencyLaboratory, generator-frecvente, Aurora, CalmWaves a ASMR.

![snímka obrazovky](screenshot.en.png)

**Aplikácia online:** https://chiuta.github.io/apps/Decibel/

## Ako používať

1. **Meranie:** stlačte „Pornește microfonul“ (Spustiť mikrofón; prehliadač požiada o povolenie), vyberte váhu a časovú konštantu. „Marchează eveniment“ (Označiť udalosť, alebo kláves M) vloží do grafu značku. „Analizează fișier audio…“ (Analyzovať zvukový súbor…) a „Încarcă exemplu“ (Načítať príklad) používajú rovnaký engine, bez mikrofónu.
2. **Kalibrácia:** bez kalibrácie sú hodnoty v dBFS (nie v dB SPL). Zadajte ručný posun alebo použite sprievodcu: 10 s meria kalibrátor alebo referenčný zvukomer a vy zadáte referenčnú hladinu. Posun sa ukladá pre každý profil (mikrofón a prehliadač) a uplatňuje sa spätne.
3. **Spektrum:** 1/3- alebo 1/1-oktávové pásma, lineárne FFT (Hannovo okno), vrchol s parabolickou interpoláciou, spektrogram; krivky NR iba pre kalibrované hodnoty.
4. **Audiogram:** čisté tóny 250 Hz–8 kHz, zjednodušená metóda Hughson–Westlake. Bez kalibrácie slúchadiel zvukomerom je výsledok iba relatívny prah, nie dB HL.
5. **Denník:** relácie (dátum, trvanie, LAeq, Lmax, miesto) sa ukladajú lokálne; export do CSV, JSON, `.fff.json` a tlač (PDF z tlačového dialógu). Tlačidlo „Șterge tot“ (Vymazať všetko) odstráni všetky lokálne údaje.
6. **Mapa (novinka vo verzii 2.0):** uložené relácie sa zoskupujú podľa miesta zadaného v karte Meranie (pole navrhuje už použité miesta; veľkosť písmen a prebytočné medzery sa ignorujú). Každé miesto zobrazuje počet relácií, celkový čas, LAeq (energetický priemer vážený trvaním), vrchol (najvyšší LAFmax) a pozadie (najnižší L90), s relatívnym pruhom, súhrnom najhlasnejšie/najtichšie a zoznamom relácií. Mapu exportujte ako CSV alebo vytlačte ako správu (PDF). Nekalibrované (dBFS) a kalibrované (dB SPL) miesta sa vedú osobitne. Mapa zostáva osobná, orientačná a necertifikovaná.

## Čo NEROBÍ, a obmedzenia

- **Nie je to certifikovaný zvukomer.** Mikrofóny telefónov/notebookov nie sú kalibrované, majú nerovnomernú frekvenčnú charakteristiku a kompresiu a nasycujú sa nad ~90–100 dB. Merania NIE SÚ právne platné a NENAHRÁDZAJÚ posúdenie expozície hluku, ktoré vyžadujú predpisy o bezpečnosti práce; skontrolujte platnú legislatívu.
- Dávka používa orientačné limity (NIOSH 85 dB(A)/8 h s výmenným pomerom 3 dB, odporúčania EÚ 80/85/87 dB(A) zo smernice 2003/10/ES alebo vaše vlastné hodnoty); nevymýšľajú sa žiadne právne hodnoty.
- Zobrazená neistota je orientačná (±3/±4/±5 dB podľa spôsobu kalibrácie, s +5 dB mimo 35–90 dB).
- Kontrola filtrov voči tolerancii triedy 2 sa robí iba pre filtre; tabuľky a tolerancie boli prepísané z pamäti a môžu obsahovať drobné chyby. Nad ~8 kHz sa bilineárne filtre odchyľujú od analógového tvaru.
- Lmax/Lmin/L10/L50/L90 vylučujú prvých 0,5 s (Fast) alebo 3 s (Slow). Relácie kratšie ako 5 s sa automaticky neukladajú.
- Žiadne krivky NC (nespoľahlivé hodnoty); NR vychádza z koeficientov ISO R 1996, prepísaných z pamäti.
- **Audiogram nie je lekársky test** a neposkytuje klinický výklad. Predvolené hodnoty RETSPL (TDH-39) sa dajú upraviť a boli prepísané z pamäti. Pri problémoch so sluchom sa obráťte na lekára ORL alebo audiológa.
- Režim súboru používa prvý kanál, až 60 minút. Šifrované balíky sa neprijímajú.
- Prehliadač môže ignorovať vypnutie AGC/potlačenia ozveny/potlačenia šumu; aplikácia to kontroluje a upozorňuje.

## Súkromie

Beží lokálne a nič neodosiela. Zvuk sa nenahráva a neopúšťa stránku; spracúva sa v reálnom čase. Nastavenia, kalibračné profily a denník sa uchovávajú iba v `localStorage` (predpona `fff.decibel.`), vo vašom prehliadači.

## Podporované formáty

Zvukové súbory: WAV PCM 8/16/24/32-bit a float 32/64 (vlastný parser), ostatné formáty cez dekodér prehliadača. Import/export: `.fff.json`; export CSV a JSON.

## Technické údaje

- Jediný `index.html`, bez externých knižníc, bez siete. Štandardná prísna CSP (`default-src 'none'`, skript s hashom SHA-256 prepočítaným pomocou `fff-kit/lib/csp.mjs`, `connect-src 'none'`); neboli potrebné žiadne úpravy CSP.
- Hladina: dBFS RMS (sínusovka plnej stupnice = −3,01 dBFS); SPL = dBFS + posun, uplatnený pri zobrazení.
- Váhy: bilineárne biquady z pólov IEC 61672, normalizované na 0 dB pri 1 kHz. Čas: exponenciálne spriemerovanie štvorcov (125 ms / 1 s).
- Spektrum: vlastné FFT radix-2, pásma IEC 61260 so základom 10. Mikrofón: `getUserMedia` + `ScriptProcessorNode` (AudioWorklet sa nepoužil kvôli CSP).
- Testy: `node tests/test.mjs` (Playwright, mikrofón simulovaný vygenerovanými súbormi WAV: sínusovka 1 kHz, ružový šum, impulzy; axe, pretečenie pri 360×740 a 1280×800, klávesnica).

## Tretie strany

Žiadna knižnica ani zdroj tretej strany.

## Preklady

Predvolený jazyk je rumunčina. Preklady do francúzštiny, taliančiny, španielčiny, portugalčiny, maďarčiny a nemčiny sú automatické a nekontrolovali ich rodení hovoriaci.

## Licencia

Licencia: MIT — pozri súbor `LICENSE` v koreni repozitára

## História

- 2.1.0 — 2026-10-31: zlúčené s líniou hubu (2.0.0): karta osobnej hlukovej mapy, moduly spoločného úložiska kit; zachováva vysvetlenie A / C / Z z 1.0.1.
- 1.0.1 — 2026-10-27: vysvetlenie váh A / C / Z jednoduchým jazykom v karte Meranie (8 jazykov); do README pridané riadky Stav a Offline; pridaný CHANGELOG.md. Body recenzie, ktoré už pokrývala verzia 1.0.0 (sprievodca kalibráciou s referenčným zvukomerom, exportovateľný denník relácií, upozornenie „nie je kalibrovaný zvukomer“), zostali nezmenené.
- 1.0.0 — 2026-10-14: prvá verzia
