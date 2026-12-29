# Decibel

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.3.3 · **Posljednje ažuriranje:** 2026-11-22

**Status:** stabilna · **Izvanmrežno:** potpuno

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Mjerač razine zvuka, analizator spektra i okvirni test sluha u jednoj HTML datoteci. Mjeri razinu zvuka u stvarnom vremenu s frekvencijskim vagama A, C i Z (IEC 61672, IIR filtri), vremenskim konstantama Fast/Slow, LAeq za odabrani interval, Lmax/Lmin, L10/L50/L90, histogramom, SEL-om i dozom buke prema odabranoj granici. Prikazuje spektar u 1/3-oktavnim i 1/1-oktavnim pojasevima (20 Hz–20 kHz) i linearni FFT, s vršnom frekvencijom i spektrogramom. Uključuje kalibraciju s pomakom u dB, generator ružičastog/bijelog šuma i sinusa od 1 kHz, zaseban audiometrijski test i lokalni dnevnik sesija. Nadopunjuje zvučne aplikacije FrequencyLaboratory, generator-frecvente, Aurora, CalmWaves i ASMR.

![snimka zaslona](screenshot.en.png)

**Aplikacija uživo:** https://chiuta.github.io/apps/Decibel/

## Kako koristiti

1. **Mjerenje:** pritisnite „Pornește microfonul“ (Pokreni mikrofon; preglednik traži dopuštenje), odaberite vagu i vremensku konstantu. „Marchează eveniment“ (Označi događaj, ili tipka M) stavlja oznaku na grafikon. „Analizează fișier audio…“ (Analiziraj audio datoteku…) i „Încarcă exemplu“ (Učitaj primjer) koriste isti mehanizam, bez mikrofona.
2. **Kalibracija:** bez kalibracije vrijednosti su u dBFS (ne u dB SPL). Unesite ručni pomak ili koristite čarobnjak: on 10 s mjeri kalibrator ili referentni mjerač razine zvuka, a vi unosite referentnu razinu. Pomak se sprema po profilu (mikrofon i preglednik) i primjenjuje retroaktivno.
3. **Spektar:** 1/3- ili 1/1-oktavni pojasevi, linearni FFT (Hannov prozor), vrh s parabolnom interpolacijom, spektrogram; NR krivulje samo za kalibrirane vrijednosti.
4. **Audiogram:** čisti tonovi 250 Hz–8 kHz, pojednostavljena metoda Hughson–Westlake. Bez kalibracije slušalica mjeračem razine zvuka rezultat je samo relativni prag, a ne dB HL.
5. **Dnevnik:** sesije (datum, trajanje, LAeq, Lmax, lokacija) spremaju se lokalno; izvoz u CSV, JSON, `.fff.json` i ispis (PDF iz dijaloga za ispis). Gumb „Șterge tot“ (Izbriši sve) briše sve lokalne podatke.
6. **Karta (novo u 2.0):** spremljene sesije grupiraju se prema lokaciji upisanoj u kartici Mjerenje (polje predlaže već korištena mjesta; velika i mala slova te višak razmaka se zanemaruju). Svako mjesto prikazuje broj sesija, ukupno vrijeme, LAeq (energetski prosjek vagan trajanjem), vrh (najviši LAFmax) i pozadinu (najniži L90), s relativnom trakom, sažetkom najglasnije/najtiše i popisom sesija. Izvezite kartu kao CSV ili je ispišite kao izvješće (PDF). Nekalibrirana (dBFS) i kalibrirana (dB SPL) mjesta vode se odvojeno. Karta ostaje osobna, okvirna i necertificirana.

## Što NE radi, i ograničenja

- **Nije certificirani mjerač razine zvuka.** Mikrofoni telefona/prijenosnika nisu kalibrirani, imaju neujednačen frekvencijski odziv i kompresiju te se zasićuju iznad ~90–100 dB. Mjerenja NISU pravno valjana i NE zamjenjuju procjenu izloženosti buci koju zahtijevaju propisi o zaštiti na radu; provjerite važeće zakonodavstvo.
- Doza koristi okvirne granice (NIOSH 85 dB(A)/8 h s faktorom zamjene 3 dB, preporuke EU-a od 80/85/87 dB(A) iz Direktive 2003/10/EZ ili vaše vlastite vrijednosti); ne izmišljaju se nikakve pravne vrijednosti.
- Prikazana nesigurnost je okvirna (±3/±4/±5 dB ovisno o metodi kalibracije, s +5 dB izvan 35–90 dB).
- Provjera filtara prema tolerancijama razreda 2 radi se samo za filtre; tablice i tolerancije prepisane su iz sjećanja i mogu sadržavati sitne pogreške. Iznad ~8 kHz bilinearni filtri odstupaju od analognog oblika.
- Lmax/Lmin/L10/L50/L90 isključuju prvih 0,5 s (Fast) ili 3 s (Slow). Sesije kraće od 5 s ne spremaju se automatski.
- Bez NC krivulja (nepouzdane vrijednosti); NR se temelji na koeficijentima ISO R 1996, prepisanima iz sjećanja.
- **Audiogram nije medicinski test** i ne daje kliničko tumačenje. Zadane vrijednosti RETSPL (TDH-39) mogu se uređivati i prepisane su iz sjećanja. U slučaju problema sa sluhom obratite se otorinolaringologu ili audiologu.
- Način rada s datotekom koristi prvi kanal, do 60 minuta. Šifrirani paketi se ne prihvaćaju.
- Preglednik može zanemariti isključivanje AGC-a/poništavanja jeke/suzbijanja šuma; aplikacija to provjerava i upozorava.

## Privatnost

Radi lokalno i ništa ne šalje. Zvuk se ne snima i ne napušta stranicu; obrađuje se u stvarnom vremenu. Postavke, profili kalibracije i dnevnik čuvaju se samo u `localStorage` (prefiks `fff.decibel.`), u vašem pregledniku.

## Podržani formati

Audio datoteke: WAV PCM 8/16/24/32-bitni i float 32/64 (vlastiti parser), ostali formati putem dekodera preglednika. Uvoz/izvoz: `.fff.json`; izvoz u CSV i JSON.

## Tehnički podaci

- Jedan `index.html`, bez vanjskih biblioteka, bez mreže. Standardni strogi CSP (`default-src 'none'`, skripta sa SHA-256 sažetkom ponovno izračunatim pomoću `fff-kit/lib/csp.mjs`, `connect-src 'none'`); nisu bile potrebne nikakve prilagodbe CSP-a.
- Razina: dBFS RMS (sinus pune skale = −3,01 dBFS); SPL = dBFS + pomak, primijenjen pri prikazu.
- Vage: bilinearni biquadi iz polova IEC 61672, normalizirani na 0 dB pri 1 kHz. Vrijeme: eksponencijalno usrednjavanje kvadrata (125 ms / 1 s).
- Spektar: vlastiti radix-2 FFT, IEC 61260 pojasevi s bazom 10. Mikrofon: `getUserMedia` + `ScriptProcessorNode` (AudioWorklet izbjegnut zbog CSP-a).
- Testovi: `node tests/test.mjs` (Playwright, mikrofon simuliran generiranim WAV datotekama: sinus 1 kHz, ružičasti šum, impulsi; axe, preljev pri 360×740 i 1280×800, tipkovnica).

## Treće strane

Nema biblioteke ni resursa trećih strana.

## Prijevodi

Zadani jezik je rumunjski. Prijevodi na francuski, talijanski, španjolski, portugalski, mađarski i njemački automatski su i nisu ih provjerili izvorni govornici.

## Licencija

Licencija: MIT — vidi datoteku `LICENSE` u korijenu repozitorija

## Povijest

- 2.1.0 — 2026-10-31: spojeno s linijom središta (2.0.0): kartica osobne karte buke, moduli zajedničke pohrane kit; zadržava objašnjenje A / C / Z iz 1.0.1.
- 1.0.1 — 2026-10-27: objašnjenje jednostavnim jezikom vaga A / C / Z u kartici Mjerenje (8 jezika); u README dodani retci Status i Izvanmrežno; dodan CHANGELOG.md. Točke recenzije već pokrivene u 1.0.0 (čarobnjak za kalibraciju s referentnim mjeračem razine zvuka, izvoziv dnevnik sesija, upozorenje „nije kalibrirani mjerač razine zvuka“) ostavljene su nepromijenjene.
- 1.0.0 — 2026-10-14: prva verzija
