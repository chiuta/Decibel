# Decibel

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.3.3 · **Soñki yañartma:** 2026-11-22

**Vaziyet:** sabit · **Oflayn:** tam

Interfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Bir HTML dosyasında ses seviyesi ölçeyici, spektr analizatorı ve işaret mahiyetinde işitme tecribesi. Ses seviyesini real vaqıtta A, C ve Z ağırlıqlandırmaları (IEC 61672, IIR filtrleri), Fast/Slow vaqıt sabitleri, saylanğan aralıq üzerinden LAeq, Lmax/Lmin, L10/L50/L90, bir histogram, SEL ve saylanğan çegke köre gürültü dozası ile ölçey. Spektrni 1/3 oktava ve 1/1 oktava bantlarında (20 Hz–20 kHz) ve çızıqlı FFT olaraq, zirve cıyılığı ve bir spektrogram ile köstere. dB ofseti ile kalibrovka, pembe/ak gürültü ve 1 kHz sinus ceneratorı, ayrı bir audiometrik tecribe ve yerli bir oturum jurnalı bar. FrequencyLaboratory, generator-frecvente, Aurora, CalmWaves ve ASMR ses ilovelerini tamamlay.

![ekran körüniş](screenshot.en.png)

**Canlı ilove:** https://chiuta.github.io/apps/Decibel/

## Nasıl qullanılır

1. **Ölçüv:** "Pornește microfonul" (Mikrofonnı başlat; brauzer izin soray) tuvmesine basıñız, ağırlıqlandırmanı ve vaqıt sabitini saylañız. "Marchează eveniment" (Vaqianı işaretle, yaki M tuşı) cedvelge bir işaret qoya. "Analizează fișier audio…" (Ses dosyasını tahlil et…) ve "Încarcă exemplu" (Misal yükle) aynı motornı mikrofonsız qullana.
2. **Kalibrovka:** Kalibrovkasız qıymetler dBFS ile berile (dB SPL degil). El ile bir ofset kirsetiñiz yaki ustanı qullanıñız: bir kalibratornı yaki mıraşet ses seviyesi ölçeyicisini 10 san ölçey, siz ise mıraşet seviyeni kirsetesiñiz. Ofset er profil içün (mikrofon ve brauzer) saqlana ve keriye doğru tatbiq etile.
3. **Spektr:** 1/3 yaki 1/1 oktava bantları, çızıqlı FFT (Hann penceresi), parabolik interpolyatsiya ile zirve, spektrogram; NR egrileri yalñız kalibrovkalanğan qıymetler içün.
4. **Audiogramma:** 250 Hz–8 kHz saf tonlar, sadeleştirilgen Hughson–Westlake usulı. Qulaqlıqlar ses seviyesi ölçeyici ile kalibrovkalanmasa, netice yalñız bağlı bir eşik olıp, dB HL degil.
5. **Jurnal:** oturumlar (tarih, devam etüv, LAeq, Lmax, yer) yerli olaraq saqlana; CSV, JSON, `.fff.json` olaraq ihraç ve basma (basma penceresinden PDF). "Șterge tot" (Episini sil) tuvmesi bütün yerli malümatnı sile.
6. **Harita (2.0 de yañı):** saqlanğan oturumlar Ölçüv sekmesinde yazılğan yerge köre toparlana (saha evelden qullanılğan yerlerni teklif ete; büyük/küçük arif ve artıq boşluqlar es alınmay). Er yer oturum sanını, umumiy vaqıtnı, LAeq'ni (devamlığa köre ağırlıqlandırılğan enerji ortası), zirveni (en yüksek LAFmax) ve fonnı (en aşağı L90) bağlı bir çubuq, en gürültülü/en sessiz hulâsası ve oturum cedveli ile köstere. Haritanı CSV olaraq ihraç etiñiz yaki esap olaraq basıñız (PDF). Kalibrovkalanmağan (dBFS) ve kalibrovkalanğan (dB SPL) yerler ayrı tutula. Harita şahsiy, işaret mahiyetinde ve sertifikatsız qala.

## Ne ETMEY ve çegler

- **Sertifikatlı ses seviyesi ölçeyici degil.** Telefon/noutbuk mikrofonları kalibrovkalanmağan, tengsiz cıyılıq cevabı ve sıqıştırmağa saiptir ve ~90–100 dB üstünde doyurıla. Ölçüvler yuridik cihetten yaramlı DEGİL ve iş emniyeti qaideleri talap etken gürültü tesirini baalamağa BEDEL DEGİL; yürgen qanunlarnı teşkeriñiz.
- Doza işaret mahiyetindeki çeglerni qullana (3 dB almaşıv nisbetli NIOSH 85 dB(A)/8 saat, 2003/10/AT Direktivasındaki Avropa Birligi'niñ 80/85/87 dB(A) tevsiyeleri yaki öz qıymetleriñiz); hiç bir yuridik qıymet uydurılmay.
- Köstergen belgisizlik işaret mahiyetinde (kalibrovka usulına köre ±3/±4/±5 dB, 35–90 dB haricinde +5 dB).
- Filtrlerniñ 2-nci sınıf toleranslarına köre teşkerüvi yalñız filtrler içün yapıla; cedveller ve toleranslar hatırdan köçirilgen ve küçük hatalar ola bilir. ~8 kHz üstünde bilinear filtrler analog şekilden çetleşe.
- Lmax/Lmin/L10/L50/L90 ilk 0,5 san'ni (Fast) yaki 3 san'ni (Slow) çıqara. 5 san'den qısqa oturumlar avtomatik saqlanmay.
- NC egrileri yoq (ışanılmaz qıymetler); NR hatırdan köçirilgen ISO R 1996 koeffitsiyentlerine tayana.
- **Audiogramma tıbbiy tecribe degil** ve klinik izah bermey. Kelişken RETSPL qıymetleri (TDH-39) deñiştirile bilir ve hatırdan köçirilgen. İşitme meselelerinde bir LOR doktoruna yaki audiologqa müracaat etiñiz.
- Dosya alı birinci kanalnı qullana, 60 daqiqağa qadar. Şifrelengen paketler qabul etilmey.
- Brauzer AGC/aks-sada bastırması/gürültü bastırmasınıñ ayrılmasını es almay bile; ilove teşkere ve ihtar ete.

## Mahremlik

Yerli çalışa ve hiç bir şey yibermey. Ses yazılmay ve saifeden çıqmay; real vaqıtta işlene. Ayarlar, kalibrovka profilleri ve jurnal yalñız brauzeriñizde `localStorage`'de (ön ek `fff.decibel.`) saqlana.

## Desteklengen formatlar

Ses dosyaları: WAV PCM 8/16/24/32 bit ve float 32/64 (öz çözümleyici), diger formatlar brauzerniñ kod açıcısı ile. İçeri/tışarı aktarma: `.fff.json`; CSV ve JSON ihraç.

## Tehnik

- Bir `index.html`, haricî kitaphane yoq, tür yoq. Standart qatı CSP (`default-src 'none'`, `fff-kit/lib/csp.mjs` ile qayta esaplanğan SHA-256 hashlı skript, `connect-src 'none'`); CSP uyğunlaştırması kerek olmadı.
- Seviye: dBFS RMS (tam ölçekli bir sinus = −3,01 dBFS); SPL = dBFS + ofset, körsetüv vaqtında tatbiq etile.
- Ağırlıqlandırmalar: IEC 61672 qutuplarından bilinear biquad'lar, 1 kHz'de 0 dB'ge normallestirilgen. Vaqıt: kvadratlarnıñ üstel ortası (125 ms / 1 san).
- Spektr: öz radix-2 FFT'si, IEC 61260 10 esaslı bantlar. Mikrofon: `getUserMedia` + `ScriptProcessorNode` (CSP sebebinden AudioWorklet qullanılmadı).
- Tecribeler: `node tests/test.mjs` (Playwright, mikrofon yaratılğan WAV dosyaları ile taqlit etile: 1 kHz sinus, pembe gürültü, impulslar; axe, 360×740 ve 1280×800'de taşuv, klaviatura).

## Üçünci taraflar

Üçünci taraf kitaphanesi yaki resursı yoq.

## Tercimeler

Kelişken til rumınçadır. Fransızca, italyanca, ispanca, portugalça, macarca ve almanca tercimeler avtomatikdir ve ana tilini bilgenler tarafından teşkerilmegen.

## Lisenziya

Lisenziya: MIT — deponıñ kök cildindeki `LICENSE` dosyasına baqıñız

## Tarih

- 2.1.0 — 2026-10-31: hub hattı (2.0.0) ile birleştirildi: şahsiy gürültü haritası sekmesi, ortaq saqlav kit modülleri; 1.0.1'deki A / C / Z izahını saqlay.
- 1.0.1 — 2026-10-27: Ölçüv sekmesinde A / C / Z ağırlıqlandırmasınıñ añlaşılır tilde izahı (8 til); README'ge Vaziyet ve Oflayn satırları qoşuldı; CHANGELOG.md qoşuldı. 1.0.0'da evelden qarşılanğan teşkerüv maddeleri (mıraşet ses seviyesi ölçeyici ile kalibrovka ustası, ihraç etilebilir oturum jurnalı, “kalibrovkalanğan ses seviyesi ölçeyici degil” ihtarı) deñiştirilmedi.
- 1.0.0 — 2026-10-14: ilk versiya
