# Decibel

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.3.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila · **Senrete:** plena

Lingvoj de la interfaco: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Sonnivela mezurilo, spektra analizilo kaj indika aŭdotesto, en unu HTML-dosiero. Ĝi mezuras la sonnivelon en reala tempo per pezigoj A, C kaj Z (IEC 61672, IIR-filtriloj), tempokonstantoj Fast/Slow, LAeq en elektita intervalo, Lmax/Lmin, L10/L50/L90, histogramo, SEL kaj bruodozo kontraŭ elektita limo. Ĝi montras la spektron en 1/3-okavaj kaj 1/1-okavaj bandoj (20 Hz–20 kHz) kaj linian FFT, kun la pinta frekvenco kaj spektrogramo. Ĝi inkluzivas kalibradon per dB-deŝovo, generilon de rozkolora/blanka bruo kaj de 1 kHz sinuso, apartan aŭdiometrian teston kaj lokan sesiolibron. Ĝi kompletigas la sonaplikaĵojn FrequencyLaboratory, generator-frecvente, Aurora, CalmWaves kaj ASMR.

![screenshot](screenshot.en.png)

**Aplikaĵo rete:** https://chiuta.github.io/apps/Decibel/

## Kiel uzi

1. **Mezurado:** premu „Pornește microfonul“ (Ŝalti mikrofonon; la retumilo petas permeson), elektu la pezigon kaj la tempokonstanton. „Marchează eveniment“ (Marki eventon, aŭ la klavo M) metas markilon sur la diagramo. „Analizează fișier audio…“ (Analizi sondosieron…) kaj „Încarcă exemplu“ (Ŝargi ekzemplon) uzas la saman motoron, sen mikrofono.
2. **Kalibrado:** sen kalibrado la valoroj estas en dBFS (ne en dB SPL). Enigu manan deŝovon aŭ uzu la asistanton: ĝi mezuras dum 10 s kalibrilon aŭ referencan sonnivelan mezurilon, kaj vi enigas la referencan nivelon. La deŝovo estas konservata laŭ profilo (mikrofono kaj retumilo) kaj aplikata retroaktive.
3. **Spektro:** 1/3- aŭ 1/1-okavaj bandoj, linia FFT (fenestro de Hann), pinto kun parabola interpolado, spektrogramo; NR-kurboj nur por kalibritaj valoroj.
4. **Audiogramo:** puraj tonoj 250 Hz–8 kHz, simpligita metodo Hughson–Westlake. Sen kalibrado de la aŭdiloj kontraŭ sonnivela mezurilo, la rezulto estas nur relativa sojlo, ne dB HL.
5. **Libro:** sesioj (dato, daŭro, LAeq, Lmax, loko) estas konservataj loke; eksporto al CSV, JSON, `.fff.json` kaj presado (PDF el la presdialogo). La butono „Șterge tot“ (Forigi ĉion) forigas ĉiujn lokajn datumojn.
6. **Mapo (nova en 2.0):** konservitaj sesioj estas grupigitaj laŭ la loko tajpita en Mezurado (la kampo proponas jam uzitajn lokojn; usklo kaj superfluaj spacoj estas ignorataj). Ĉiu loko montras nombron de sesioj, tutan tempon, LAeq (energia mezumo pezigita laŭ daŭro), pinton (plej alta LAFmax) kaj fonon (plej malalta L90), kun relativa stango, resumo de plej laŭta/plej trankvila kaj sian liston de sesioj. Eksportu la mapon kiel CSV aŭ presu ĝin kiel raporton (PDF). Nekalibritaj (dBFS) kaj kalibritaj (dB SPL) lokoj estas tenataj aparte. La mapo restas persona, indika kaj necertigita.

## Kion ĝi NE faras, kaj limoj

- **Ĝi ne estas atestita sonnivela mezurilo.** Mikrofonoj de telefonoj/tekokomputiloj ne estas kalibritaj, havas neegalan frekvencrespondon kaj kunpremon, kaj saturiĝas super ~90–100 dB. La mezuroj NE estas juro-validaj kaj NE anstataŭas la taksadon de brua ekspozicio postulatan de regularoj pri labora sekureco; kontrolu la aplikeblan leĝaron.
- La dozo uzas indikajn limojn (NIOSH 85 dB(A)/8 h kun 3 dB interŝanĝa rapideco, la rekomendoj de EU 80/85/87 dB(A) laŭ Direktivo 2003/10/EK, aŭ viaj propraj valoroj); neniuj leĝaj valoroj estas inventataj.
- La montrata necerteco estas indika (±3/±4/±5 dB laŭ la kalibrada metodo, kun +5 dB ekster 35–90 dB).
- La kontrolo de la filtriloj kontraŭ toleremoj de Klaso 2 estas farata nur por la filtriloj; la tabeloj kaj toleremoj estis transskribitaj el memoro kaj povas enhavi malgrandajn erarojn. Super ~8 kHz la bilinearaj filtriloj deviĝas de la analoga formo.
- Lmax/Lmin/L10/L50/L90 ekskludas la unuajn 0,5 s (Fast) aŭ 3 s (Slow). Sesioj pli mallongaj ol 5 s ne estas konservataj aŭtomate.
- Neniuj NC-kurboj (nefidindaj valoroj); NR baziĝas sur koeficientoj de ISO R 1996, transskribitaj el memoro.
- **La audiogramo ne estas medicina testo** kaj donas neniun klinikan interpreton. La defaŭltaj RETSPL-valoroj (TDH-39) estas redakteblaj kaj estis transskribitaj el memoro. Pri aŭdproblemoj, konsultu otorinolaringologon aŭ aŭdiologon.
- La dosiera reĝimo uzas la unuan kanalon, ĝis 60 minutoj. Ĉifritaj pakaĵoj ne estas akceptataj.
- La retumilo povas ignori la malŝaltadon de AGC/eĥo-nuligo/brua subpremo; la aplikaĵo kontrolas kaj avertas.

## Privateco

Ĝi funkcias loke kaj nenion sendas. Sono ne estas registrata kaj ne forlasas la paĝon; ĝi estas prilaborata en reala tempo. Agordoj, kalibradaj profiloj kaj la libro estas konservataj nur en `localStorage` (prefikso `fff.decibel.`), en via retumilo.

## Subtenataj formatoj

Sondosieroj: WAV PCM 8/16/24/32-bita kaj float 32/64 (propra analizilo), aliaj formatoj per la malkodilo de la retumilo. Importo/eksporto: `.fff.json`; eksporto CSV kaj JSON.

## Teknike

- Unu sola `index.html`, sen eksteraj bibliotekoj, sen reto. Norma strikta CSP (`default-src 'none'`, skripto kun SHA-256-haŝo rekalkulita per `fff-kit/lib/csp.mjs`, `connect-src 'none'`); neniu adapto de CSP estis necesa.
- Nivelo: dBFS RMS (plenskala sinuso = −3,01 dBFS); SPL = dBFS + deŝovo, aplikata je la montrado.
- Pezigoj: bilinearaj biquad-oj el la poloj de IEC 61672, normaligitaj al 0 dB ĉe 1 kHz. Tempo: eksponenta averaĝado de kvadratoj (125 ms / 1 s).
- Spektro: propra radix-2 FFT, IEC 61260 bandoj kun bazo 10. Mikrofono: `getUserMedia` + `ScriptProcessorNode` (AudioWorklet evitita pro la CSP).
- Testoj: `node tests/test.mjs` (Playwright, mikrofono simulita per generitaj WAV-dosieroj: 1 kHz sinuso, rozkolora bruo, impulsoj; axe, superfluo je 360×740 kaj 1280×800, klavaro).

## Triaj partioj

Neniu biblioteko aŭ rimedo de triaj partioj.

## Tradukoj

La defaŭlta lingvo estas la rumana. La tradukoj al la franca, itala, hispana, portugala, hungara kaj germana estas aŭtomataj kaj ne estis kontrolitaj de denaskaj parolantoj.

## Licenco

Licenco: MIT — vidu la dosieron `LICENSE` en la radiko de la deponejo

## Historio

- 2.1.0 — 2026-10-31: kunfandita kun la ĉefa linio (2.0.0): langeto de persona bruomapo, moduloj de la komuna konservilo; konservas la klarigon pri A / C / Z el 1.0.1.
- 1.0.1 — 2026-10-27: klarigo en simpla lingvo pri la pezigo A / C / Z en la langeto Mezurado (8 lingvoj); aldonitaj linioj Stato kaj Senrete en README; aldonita CHANGELOG.md. Revizieroj jam kovritaj en 1.0.0 (kalibrada asistanto kun referenca sonnivela mezurilo, eksportebla sesiolibro, averto „ne estas kalibrita sonnivela mezurilo“) restis neŝanĝitaj.
- 1.0.0 — 2026-10-14: unua versio
