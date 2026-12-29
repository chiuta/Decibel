# Decibel

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.3.3 · **Përditësuar së fundi:** 22.11.2026

**Statusi:** i qëndrueshëm · **Offline:** i plotë

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Matës i nivelit të zërit, analizues i spektrit dhe test orientues i dëgjimit, në një skedar të vetëm HTML. Mat nivelin e zërit në kohë reale me peshime A, C dhe Z (IEC 61672, filtra IIR), konstante kohe Fast/Slow, LAeq për një interval të zgjedhur, Lmax/Lmin, L10/L50/L90, histogram, SEL dhe dozën e zhurmës kundrejt një kufiri të zgjedhur. Shfaq spektrin në breza 1/3-oktavë dhe 1/1-oktavë (20 Hz–20 kHz) dhe FFT lineare, me frekuencën e kulmit dhe një spektrogram. Përfshin kalibrim me zhvendosje në dB, gjenerator zhurme rozë/të bardhë dhe sinusoide 1 kHz, test të veçantë audiometrik dhe regjistër lokal të seancave. Plotëson aplikacionet e zërit FrequencyLaboratory, generator-frecvente, Aurora, CalmWaves dhe ASMR.

![screenshot](screenshot.en.png)

**Aplikacioni online:** https://chiuta.github.io/apps/Decibel/

## Si përdoret

1. **Matja:** shtypni „Pornește microfonul“ (Ndiz mikrofonin; shfletuesi kërkon leje), zgjidhni peshimin dhe konstanten e kohës. „Marchează eveniment“ (Shëno ngjarje, ose tasti M) vendos një shënues në grafik. „Analizează fișier audio…“ (Analizo skedar audio…) dhe „Încarcă exemplu“ (Ngarko shembull) përdorin të njëjtin motor, pa mikrofon.
2. **Kalibrimi:** pa kalibrim, vlerat janë në dBFS (jo në dB SPL). Futni një zhvendosje manuale ose përdorni asistentin: ai mat për 10 s një kalibrator ose një matës referues të nivelit të zërit, dhe ju futni nivelin referues. Zhvendosja ruhet për çdo profil (mikrofon dhe shfletues) dhe zbatohet prapaveprues.
3. **Spektri:** breza 1/3- ose 1/1-oktavë, FFT lineare (dritare Hann), kulm me interpolim parabolik, spektrogram; kurbat NR vetëm për vlera të kalibruara.
4. **Audiograma:** tone të pastra 250 Hz–8 kHz, metoda e thjeshtuar Hughson–Westlake. Pa kalibrimin e kufjeve kundrejt një matësi të nivelit të zërit, rezultati është vetëm prag relativ, jo dB HL.
5. **Regjistri:** seancat (data, kohëzgjatja, LAeq, Lmax, vendndodhja) ruhen lokalisht; eksport në CSV, JSON, `.fff.json` dhe printim (PDF nga dritarja e printimit). Butoni „Șterge tot“ (Fshi gjithçka) fshin të gjitha të dhënat lokale.
6. **Harta (e re në 2.0):** seancat e ruajtura grupohen sipas vendndodhjes së shkruar te Matja (fusha sugjeron vende të përdorura tashmë; shkronjat e mëdha/të vogla dhe hapësirat e tepërta shpërfillen). Çdo vend tregon numrin e seancave, kohën totale, LAeq (mesatare energjie e peshuar sipas kohëzgjatjes), kulmin (LAFmax më i lartë) dhe sfondin (L90 më i ulët), me një shirit relativ, një përmbledhje të më të zhurmshmit/më të qetit dhe listën e seancave. Hartën mund ta eksportoni si CSV ose ta printoni si raport (PDF). Vendet e pakalibruara (dBFS) dhe të kalibruara (dB SPL) mbahen të ndara. Harta mbetet personale, orientuese dhe e pacertifikuar.

## Çfarë NUK bën, dhe kufizimet

- **Nuk është matës i certifikuar i nivelit të zërit.** Mikrofonat e telefonave/laptopëve nuk janë të kalibruar, kanë përgjigje të pabarabartë në frekuencë dhe kompresim, dhe ngopen mbi ~90–100 dB. Matjet NUK kanë vlefshmëri ligjore dhe NUK zëvendësojnë vlerësimin e ekspozimit ndaj zhurmës që kërkojnë rregullat e sigurisë në punë; kontrolloni legjislacionin në fuqi.
- Doza përdor kufij orientues (NIOSH 85 dB(A)/8 orë me shkallë këmbimi 3 dB, rekomandimet e BE-së 80/85/87 dB(A) nga Direktiva 2003/10/KE, ose vlerat tuaja); nuk shpikim vlera ligjore.
- Pasiguria e shfaqur është orientuese (±3/±4/±5 dB sipas metodës së kalibrimit, me +5 dB jashtë 35–90 dB).
- Kontrolli i filtrave kundrejt tolerancave të Klasës 2 bëhet vetëm për filtrat; tabelat dhe tolerancat janë transkriptuar nga memoria dhe mund të përmbajnë gabime të vogla. Mbi ~8 kHz filtrat bilinearë shmangen nga forma analoge.
- Lmax/Lmin/L10/L50/L90 përjashtojnë 0,5 s e para (Fast) ose 3 s (Slow). Seancat më të shkurtra se 5 s nuk ruhen automatikisht.
- Pa kurba NC (vlera të pabesueshme); NR bazohet në koeficientët ISO R 1996, të transkriptuar nga memoria.
- **Audiograma nuk është test mjekësor** dhe nuk jep interpretim klinik. Vlerat e paracaktuara RETSPL (TDH-39) janë të redaktueshme dhe janë transkriptuar nga memoria. Për probleme dëgjimi, konsultohuni me një mjek ORL ose një audiolog.
- Modaliteti i skedarit përdor kanalin e parë, deri në 60 minuta. Paketat e enkriptuara nuk pranohen.
- Shfletuesi mund ta shpërfillë çaktivizimin e AGC/anulimit të jehonës/shtypjes së zhurmës; aplikacioni e kontrollon dhe paralajmëron.

## Privatësia

Funksionon lokalisht dhe nuk dërgon asgjë. Zëri nuk regjistrohet dhe nuk del nga faqja; përpunohet në kohë reale. Cilësimet, profilet e kalibrimit dhe regjistri ruhen vetëm në `localStorage` (prefiksi `fff.decibel.`), në shfletuesin tuaj.

## Formatet e mbështetura

Skedarë audio: WAV PCM 8/16/24/32-bit dhe float 32/64 (parser i vetë), formate të tjera përmes dekoderit të shfletuesit. Import/eksport: `.fff.json`; eksport CSV dhe JSON.

## Teknike

- Një `index.html` i vetëm, pa biblioteka të jashtme, pa rrjet. CSP standarde e rreptë (`default-src 'none'`, skript me hash SHA-256 të rillogaritur me `fff-kit/lib/csp.mjs`, `connect-src 'none'`); nuk u deshën përshtatje të CSP.
- Niveli: dBFS RMS (një sinusoide në shkallë të plotë = −3,01 dBFS); SPL = dBFS + zhvendosja, e zbatuar gjatë shfaqjes.
- Peshimet: biquad bilinearë nga polet IEC 61672, të normalizuar në 0 dB te 1 kHz. Koha: mesatarizim eksponencial i katrorëve (125 ms / 1 s).
- Spektri: FFT radix-2 e vetë, breza IEC 61260 me bazë 10. Mikrofoni: `getUserMedia` + `ScriptProcessorNode` (AudioWorklet u shmang për shkak të CSP).
- Testet: `node tests/test.mjs` (Playwright, mikrofon i simuluar me skedarë WAV të gjeneruar: sinusoide 1 kHz, zhurmë rozë, impulse; axe, tejmbushje në 360×740 dhe 1280×800, tastierë).

## Palë të treta

Asnjë bibliotekë ose burim i palëve të treta.

## Përkthimet

Gjuha e paracaktuar është rumanishtja. Përkthimet në frëngjisht, italisht, spanjisht, portugalisht, hungarisht dhe gjermanisht janë automatike dhe nuk janë kontrolluar nga folës vendas.

## Licenca

Licenca: MIT — shihni skedarin `LICENSE` në rrënjën e depos

## Historiku

- 2.1.0 — 2026-10-31: bashkuar me vijën kryesore (2.0.0): skeda e hartës personale të zhurmës, module të kit-it të ruajtjes së përbashkët; ruan shpjegimin A / C / Z nga 1.0.1.
- 1.0.1 — 2026-10-27: shpjegim në gjuhë të thjeshtë i peshimit A / C / Z te skeda Matja (8 gjuhë); shtuar rreshtat Statusi dhe Offline te README; shtuar CHANGELOG.md. Pikat e rishikimit të mbuluara tashmë në 1.0.0 (asistenti i kalibrimit me matës referues të nivelit të zërit, regjistri i seancave i eksportueshëm, paralajmërimi „nuk është matës i kalibruar i nivelit të zërit“) u lanë të pandryshuara.
- 1.0.0 — 2026-10-14: versioni i parë
