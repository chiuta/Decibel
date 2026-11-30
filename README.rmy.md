# Decibel

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.3.3 · **Palutni nevoimos:** 2026-11-22

**Statusi:** stabilno · **Offline:** sigo

Čhiba e interfaçaqiri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Mušuro e zuralimasqo (sound level meter), analizatori e spektroski thaj indikativno test e šunibnaskoro, ande jekh HTML file. Muśel e zuralimos e zuvaqoro ando čačo vaxt e A, C thaj Z pondêrimasa (IEC 61672, IIR filtrura), e vaxtăqe konstantenca Fast/Slow, LAeq pe jekh interval so alosares, Lmax/Lmin, L10/L50/L90, jekh histogramasa, SEL thaj e doza e zuralimaskiri pe jekh limita so alosares. Sikavel e spektro ande bandi e 1/3-oktavăqe thaj 1/1-oktavăqe (20 Hz–20 kHz) thaj jekh liniaro FFT, e frekvencasa e pikoski thaj jekh spektrogramasa. Ela ande lo kalibrarimos jekhe offset-esa ando dB, jekh generatori e rozovone/parne zuralimaskoro thaj e sinusoida e 1 kHz, jekh užo audiometriko test thaj jekh lokalno jurnalo e sesiunengoro. Kompletil e zuvaqonre aplikaçii FrequencyLaboratory, generator-frecvente, Aurora, CalmWaves thaj ASMR.

![screenshot](screenshot.en.png)

**Aplikaçia live:** https://chiuta.github.io/apps/Decibel/

## Sar te xasnares

1. **Mušuripe:** thab "Pornește microfonul" (Startuin o mikrofono; o browseri puchel permisiuna), ale e pondêrimos thaj e vaxtăqi konstanta. "Marchează eveniment" (Markuin jekh eveniment, vaj e tasta M) čhivel jekh marka pe grafiko. "Analizează fișier audio…" (Analizuin jekh audio file…) thaj "Încarcă exemplu" (Čhiv jekh eksempli) xasnaren o isto motori, bi mikrofonosko.
2. **Kalibrarimos:** bi kalibrarimosko, e valori si ando dBFS (naj ando dB SPL). Čhiv jekh manualno offset vaj xasnar o wizardi: mušuel 10 s jekh kalibratori vaj jekh referençiako mušuro e zuralimasqo, thaj tu čhives e referençiako nivelo. O offset garavel pe sako profilo (mikrofono thaj browseri) thaj lašol retroaktivno.
3. **Spektro:** bandi e 1/3- vaj 1/1-oktavăqe, liniaro FFT (Hann prozori), piko parabolikone interpolaçiasa, spektrograma; kurbe NR numa pe e kalibrime valori.
4. **Audiograma:** čače tonuri 250 Hz–8 kHz, simplificime metoda Hughson–Westlake. Bi kalibrarimosko e kanengre-sluxalnikonge pe jekh mušuro e zuralimasqo, o rezultati si numa jekh relativno prago, na dB HL.
5. **Jurnalo:** e sesiuni (data, kala, LAeq, Lmax, than) garaven lokalno; eksporto ando CSV, JSON, `.fff.json` thaj printuimos (PDF andar o dialogo e printuimaskoro). O buton "Șterge tot" (Šuvdel savore) šuvdel sa e lokalne datura.
6. **Harta (nevo ande 2.0):** e garade sesiuni si grupime pala o than so ramosardes ande Mušuripe (o than sugerinel e thanura so si xasnarde; e shpicura thaj e maxlo-ladžarde spaçii na dikhen). Sako than sikavel e numro e sesiunengoro, e sa kalo, LAeq (e energia e mediako ponderime pala kala), pik (o maj bari LAFmax) thaj fondi (o maj tikno L90), jekh relativno bara, jekh rezumato e maj zuralone/maj shukarone thaj lesqo lisinipe e sesiunengoro. Eksportuin e harta sar CSV vaj printuin la sar raporto (PDF). E thanura bi kalibrarimosko (dBFS) thaj e kalibrime (dB SPL) rakhen peste alag. E harta ačhel personalno, indikativno thaj bi sertifikatosko.

## So NA kerel, thaj e limite

- **Naj sertifikuime mušuro e zuralimasqo.** E mikrofonura e telefonengre/laptopengre naj kalibrime, si len jekh na-ravno frekvencako zoralimos thaj kompresia, thaj saturin maj opre katar ~90–100 dB. E mušuripa NA SI legalo-valabile thaj NA mudaren e evaluarimos e ekspozițiako e zuralimaskoro so kamlol e regule e sigurançiako ando buti; dikh e legislația so lašol.
- E doza xasnarel indikative limite (NIOSH 85 dB(A)/8 ori jekh exchange rate e 3 dB, e rekomandări e EU 80/85/87 dB(A) andar e Direktiva 2003/10/CE, vaj tumare korkoro valori); naj sikade legale valori so naj.
- E sikavni nesiguranca si indikativo (±3/±4/±5 dB pala e metoda e kalibrarimoski, +5 dB avral 35–90 dB).
- O kontrolo e filterengoro pe e toleranci e Klasa 2 kerdol numa pale filtrura; e tabele thaj e toleranci si ramome andar o yilo-dumo thaj šaj si len cine greșeli. Maj opre katar ~8 kHz e bilinearne filtrura xasnaren katar e analogo forma.
- Lmax/Lmin/L10/L50/L90 na lašon e anglune 0,5 s (Fast) vaj 3 s (Slow). E sesiuni maj cine katar 5 s na garaven pe lende korkoro.
- Naj NC kurbe (valori bi pačivale); NR si pe e koeficienti ISO R 1996, ramome andar o yilo-dumo.
- **O audiograma naj medicinako test** thaj na del klinikako interpretarimos. E valori e RETSPL (TDH-39) pe so si but si editabile thaj si ramome andar o yilo-dumo. Pe problemi e šunibnaske, pučh jekh ORL doktori vaj jekh audiologi.
- O file mod xasnarel o angluno kanali, ji ko 60 minuturi. E šifrime pacheturi na lašon.
- O browseri šaj te na dikhel o phandipe e AGC/echo cancellation/noise suppression; e aplikaçia ćidel thaj ćhinel.

## Privatnost

Kerel buti lokalno thaj ni so na bičhalel. O zuralimos na zapisuil thaj na nakhel avral e pagina; procesuil ando čačo vaxt. E setarimata, e kalibrarimaskre profilura thaj o jurnalo garaven numa ande `localStorage` (prefiksi `fff.decibel.`), ando tumaro browseri.

## Formati so si sprijinime

Audio files: WAV PCM 8/16/24/32-bit thaj float 32/64 (korkoro parser), aver formati prin o dekoderi e browserosko. Import/eksporto: `.fff.json`; eksporto CSV thaj JSON.

## Tehniko

- Jekh `index.html`, bi avrutne bibliotek, bi rețea. Standardno strikto CSP (`default-src 'none'`, skripto jekhe SHA-256 hash-esa pale kalkulime e `fff-kit/lib/csp.mjs`, `connect-src 'none'`); naj trebulile adaptări e CSP-eske.
- Nivelo: dBFS RMS (jekh sinusoida e pherdo skala = −3,01 dBFS); SPL = dBFS + offset, lašol ando vaxt e sikavimaskoro.
- Pondêrimata: bilinearne biquadura andar e poli IEC 61672, normalizime pe 0 dB ko 1 kHz. Vaxt: eksponențialno medio e kvadratengoro (125 ms / 1 s).
- Spektro: korkoro radix-2 FFT, bandi IEC 61260 base-10. Mikrofono: `getUserMedia` + `ScriptProcessorNode` (AudioWorklet na lašol anda o CSP).
- Teste: `node tests/test.mjs` (Playwright, mikrofono simulime e generime WAV files: sinusoida 1 kHz, rozovo zuralimos, impulsi; axe, overflow ko 360×740 thaj 1280×800, klaviatura).

## Trito

Naj bibliotek vaj resursa katar aver.

## Prevoduri

E čhiba e implicitoski si e rumunikani. E prevoduri ando fransuzikano, italianikano, španjolikano, portugalikano, ungrikano thaj nemčikano si automatiče thaj naj kontrolime katar manuša so rakharen kodo čhiba.

## Licença

Licença: MIT — dikh o file `LICENSE` ando koreno e repozitoriosko

## Istoria

- 2.1.0 — 2026-10-31: jekhetanime e hub liniaja (2.0.0): tab e personalno harta e zuralimaskiri, moduli e kit e jekhetane garavimaskoro; rakhel e eksplikaçia A / C / Z andar e 1.0.1.
- 1.0.1 — 2026-10-27: eksplikaçia ande saralo čhib e pondêrimaskiri A / C / Z ando tab Mušuripe (8 čhiba); e rindi Statusi thaj Offline thode ando README; thodo CHANGELOG.md. E punktura e rezensiakre so sas dyi ande 1.0.0 (wizardi e kalibrarimaskoro e referençiako mušuronca, jurnalo e sesiunengoro so šaj eksportuil, avertizmos “naj kalibrime mušuro e zuralimasqo”) ačhile bi paruvibnaskoro.
- 1.0.0 — 2026-10-14: angluni versia
