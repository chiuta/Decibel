# Decibel

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.3.3 · **Novissime renovatum:** 22 Novembris 2026

**Status:** stabilis · **Sine rete:** plene

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Instrumentum ad gradum soni metiendum, analysator spectri et probatio auditus indicativa, in uno tabulario HTML. Gradum soni tempore reali metitur ponderationibus A, C et Z (IEC 61672, filtris IIR), constantibus temporis Fast/Slow, LAeq in intervallo electo, Lmax/Lmin, L10/L50/L90, histogrammate, SEL et dosi strepitus ad terminum electum relata. Spectrum in vittis tertiae octavae et octavae integrae (20 Hz–20 kHz) et FFT linearem exhibet, cum frequentia culminis et spectrogrammate. Includit calibrationem per translationem in dB, generatorem strepitus rosei/albi et sinus 1 kHz, probationem audiometricam separatam et commentarium sessionum localem. Applicationes sonorum FrequencyLaboratory, generator-frecvente, Aurora, CalmWaves et ASMR complet.

![screenshot](screenshot.en.png)

**Applicatio in rete:** https://chiuta.github.io/apps/Decibel/

## Quomodo adhibeatur

1. **Mensura:** preme „Pornește microfonul“ (Microphonum accende; navigatrum veniam petit), pondus et constantem temporis elige. „Marchează eveniment“ (Eventum nota, vel clavis M) signum in diagrammate ponit. „Analizează fișier audio…“ (Tabularium sonorum analyza…) et „Încarcă exemplu“ (Exemplum onera) eodem motore utuntur, sine microphono.
2. **Calibratio:** sine calibratione valores sunt in dBFS (non in dB SPL). Translationem manualem inscribe vel adiutore utere: is per 10 s calibratorem vel instrumentum referentiae ad gradum soni metiendum metitur, et tu gradum referentiae inscribis. Translatio pro singulis profilis (microphono et navigatro) servatur et retroactive applicatur.
3. **Spectrum:** vittae tertiae octavae vel octavae integrae, FFT linearis (fenestra Hann), culmen cum interpolatione parabolica, spectrogramma; curvae NR tantum pro valoribus calibratis.
4. **Audiogramma:** soni puri 250 Hz–8 kHz, methodus Hughson–Westlake simplificata. Sine calibratione auriculorum ad instrumentum soni metiendum, eventus est solum limen relativum, non dB HL.
5. **Commentarium:** sessiones (dies, duratio, LAeq, Lmax, locus) localiter servantur; exportatio in CSV, JSON, `.fff.json` et impressio (PDF e dialogo impressionis). Botto „Șterge tot“ (Omnia dele) omnia data localia delet.
6. **Tabula (nova in 2.0):** sessiones servatae secundum locum in Mensura scriptum coniunguntur (campus locos iam adhibitos suggerit; maiusculae et spatia superflua neglegentur). Quisque locus numerum sessionum, tempus totum, LAeq (medium energiae secundum durationem ponderatum), culmen (summum LAFmax) et fundum (infimum L90) ostendit, cum virga relativa, summa loci strepitosissimi/quietissimi et indice sessionum. Tabulam ut CSV exportare vel ut relationem (PDF) imprimere licet. Loci non calibrati (dBFS) et calibrati (dB SPL) seorsum servantur. Tabula manet privata, indicativa et non certificata.

## Quae NON facit, et limites

- **Non est instrumentum certificatum ad gradum soni metiendum.** Microphona telephonorum/computatrorum portabilium non sunt calibrata, responsum frequentiae inaequale et compressionem habent, et supra ~90–100 dB saturantur. Mensurae NON sunt legitime validae et aestimationem expositionis strepitui, quam normae securitatis laboris exigunt, NON substituunt; legislationem applicabilem inspice.
- Dosis limitibus indicativis utitur (NIOSH 85 dB(A)/8 h cum ratione commutationis 3 dB, commendationes UE 80/85/87 dB(A) ex Directiva 2003/10/CE, vel tuis valoribus); nulli valores legales finguntur.
- Incertitudo exhibita indicativa est (±3/±4/±5 dB secundum methodum calibrationis, cum +5 dB extra 35–90 dB).
- Verificatio filtrorum ad tolerantias Classis 2 pro filtris solis fit; tabulae et tolerantiae ex memoria transcriptae sunt et parvos errores continere possunt. Supra ~8 kHz filtra bilinearia a forma analogica discedunt.
- Lmax/Lmin/L10/L50/L90 primos 0,5 s (Fast) vel 3 s (Slow) excludunt. Sessiones breviores quam 5 s non automatice servantur.
- Nullae curvae NC (valores incerti); NR in coefficientibus ISO R 1996 nititur, ex memoria transcriptis.
- **Audiogramma non est probatio medica** et nullam interpretationem clinicam praebet. Valores RETSPL praedefiniti (TDH-39) editi possunt et ex memoria transcripti sunt. Si auditus laborat, medicum ORL vel audiologum consule.
- Modus tabularii primo canali utitur, usque ad 60 minuta. Fasciculi encryptati non accipiuntur.
- Navigatrum deactivationem AGC/exstinctionis echo/suppressionis strepitus neglegere potest; applicatio verificat et monet.

## Secretum

Localiter currit et nihil mittit. Sonus non registratur neque paginam relinquit; tempore reali tractatur. Optiones, profili calibrationis et commentarium tantum in `localStorage` (praefixum `fff.decibel.`), in navigatro tuo servantur.

## Formae sustentae

Tabularia sonora: WAV PCM 8/16/24/32-bit et float 32/64 (analysator proprius), aliae formae per decoder navigatri. Importatio/exportatio: `.fff.json`; exportatio CSV et JSON.

## Technica

- Unum `index.html`, sine bibliothecis externis, sine rete. CSP rigida vulgaris (`default-src 'none'`, scriptum cum hash SHA-256 per `fff-kit/lib/csp.mjs` recomputato, `connect-src 'none'`); nullae accommodationes CSP necessariae fuerunt.
- Gradus: dBFS RMS (sinus plenae scalae = −3,01 dBFS); SPL = dBFS + translatio, in exhibendo applicata.
- Ponderationes: biquadae bilineares ex polis IEC 61672, ad 0 dB in 1 kHz normalizatae. Tempus: medium exponentiale quadratorum (125 ms / 1 s).
- Spectrum: FFT radix-2 propria, vittae IEC 61260 basis 10. Microphonum: `getUserMedia` + `ScriptProcessorNode` (AudioWorklet ob CSP vitatum).
- Probationes: `node tests/test.mjs` (Playwright, microphonum tabulariis WAV generatis simulatum: sinus 1 kHz, strepitus roseus, impulsus; axe, redundantia in 360×740 et 1280×800, tabulatum clavium).

## Tertiae partes

Nulla bibliotheca nec res tertiae partis.

## Translationes

Lingua praedefinita est Romanica (Dacoromana). Translationes in Francogallicum, Italicum, Hispanicum, Lusitanum, Hungaricum et Germanicum automaticae sunt nec a loquentibus nativis verificatae.

## Licentia

Licentia: MIT — vide tabularium `LICENSE` in radice repositorii

## Historia

- 2.1.0 — 2026-10-31: cum linea principali (2.0.0) coniunctum: tabella tabulae strepitus personalis, moduli instrumenti communis ad condendum; explicationem A / C / Z ex 1.0.1 servat.
- 1.0.1 — 2026-10-27: explicatio simplici sermone ponderationis A / C / Z in tabella Mensura (8 linguae); lineae Status et Sine rete in README additae; CHANGELOG.md additum. Puncta recensionis iam in 1.0.0 tractata (adiutor calibrationis cum instrumento referentiae ad gradum soni metiendum, commentarium sessionum exportabile, monitum „non est instrumentum calibratum ad gradum soni metiendum“) immutata relicta sunt.
- 1.0.0 — 2026-10-14: prima versio
