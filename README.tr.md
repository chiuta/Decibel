# Decibel

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.3.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı · **Çevrimdışı:** tam

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Tek bir HTML dosyasında ses seviyesi ölçer, spektrum analizörü ve gösterge niteliğinde işitme testi. Ses seviyesini gerçek zamanlı olarak A, C ve Z ağırlıklandırmalarıyla (IEC 61672, IIR filtreleri), Fast/Slow zaman sabitleriyle, seçilen aralık üzerinden LAeq, Lmax/Lmin, L10/L50/L90, bir histogram, SEL ve seçilen sınıra göre gürültü dozu ile ölçer. Spektrumu 1/3 oktav ve 1/1 oktav bantlarında (20 Hz–20 kHz) ve doğrusal FFT olarak, tepe frekansı ve bir spektrogramla gösterir. dB ofsetli kalibrasyon, pembe/beyaz gürültü ve 1 kHz sinüs üreteci, ayrı bir odyometri testi ve yerel bir oturum günlüğü içerir. FrequencyLaboratory, generator-frecvente, Aurora, CalmWaves ve ASMR ses uygulamalarını tamamlar.

![ekran görüntüsü](screenshot.en.png)

**Canlı uygulama:** https://chiuta.github.io/apps/Decibel/

## Nasıl kullanılır

1. **Ölçüm:** "Pornește microfonul" (Mikrofonu başlat; tarayıcı izin ister) düğmesine basın, ağırlıklandırmayı ve zaman sabitini seçin. "Marchează eveniment" (Olay işaretle, veya M tuşu) grafiğe bir işaret koyar. "Analizează fișier audio…" (Ses dosyasını çözümle…) ve "Încarcă exemplu" (Örnek yükle) aynı motoru mikrofonsuz kullanır.
2. **Kalibrasyon:** Kalibrasyon olmadan değerler dBFS cinsindendir (dB SPL değil). El ile bir ofset girin veya sihirbazı kullanın: bir kalibratörü ya da referans bir ses seviyesi ölçeri 10 sn ölçer ve siz referans seviyeyi girersiniz. Ofset profil başına (mikrofon ve tarayıcı) kaydedilir ve geriye dönük olarak uygulanır.
3. **Spektrum:** 1/3 veya 1/1 oktav bantları, doğrusal FFT (Hann penceresi), parabolik interpolasyonlu tepe, spektrogram; NR eğrileri yalnızca kalibre edilmiş değerler için.
4. **Odyogram:** 250 Hz–8 kHz saf tonlar, basitleştirilmiş Hughson–Westlake yöntemi. Kulaklıklar bir ses seviyesi ölçerle kalibre edilmezse sonuç yalnızca göreli bir eşiktir, dB HL değildir.
5. **Günlük:** oturumlar (tarih, süre, LAeq, Lmax, konum) yerel olarak kaydedilir; CSV, JSON, `.fff.json` olarak dışa aktarım ve yazdırma (yazdırma penceresinden PDF). "Șterge tot" (Tümünü sil) düğmesi tüm yerel verileri siler.
6. **Harita (2.0'da yeni):** kaydedilen oturumlar, Ölçüm sekmesinde yazılan konuma göre gruplanır (alan, daha önce kullanılan yerleri önerir; büyük/küçük harf ve fazla boşluklar yok sayılır). Her yer; oturum sayısını, toplam süreyi, LAeq'i (süreyle ağırlıklandırılmış enerji ortalaması), tepeyi (en yüksek LAFmax) ve arka planı (en düşük L90) göreli bir çubukla, en gürültülü/en sessiz özetiyle ve oturum listesiyle gösterir. Haritayı CSV olarak dışa aktarın veya rapor olarak yazdırın (PDF). Kalibre edilmemiş (dBFS) ve kalibre edilmiş (dB SPL) yerler ayrı tutulur. Harita kişisel, gösterge niteliğinde ve sertifikasızdır.

## Ne YAPMAZ ve sınırlar

- **Sertifikalı bir ses seviyesi ölçer değildir.** Telefon/dizüstü mikrofonları kalibre değildir, düzensiz bir frekans yanıtı ve sıkıştırmaya sahiptir ve ~90–100 dB üzerinde doygunluğa ulaşır. Ölçümler yasal olarak GEÇERLİ DEĞİLDİR ve iş güvenliği kurallarının gerektirdiği gürültüye maruziyet değerlendirmesinin YERİNİ TUTMAZ; geçerli mevzuatı kontrol edin.
- Doz, gösterge niteliğinde sınırlar kullanır (3 dB değişim oranlı NIOSH 85 dB(A)/8 sa, 2003/10/AT sayılı Direktif'teki AB'nin 80/85/87 dB(A) önerileri veya kendi değerleriniz); hiçbir yasal değer uydurulmaz.
- Gösterilen belirsizlik gösterge niteliğindedir (kalibrasyon yöntemine göre ±3/±4/±5 dB, 35–90 dB dışında +5 dB).
- Filtrelerin Sınıf 2 toleranslarına göre denetimi yalnızca filtreler için yapılır; tablolar ve toleranslar hafızadan aktarılmıştır ve küçük hatalar içerebilir. ~8 kHz üzerinde çift doğrusal (bilinear) filtreler analog biçimden sapar.
- Lmax/Lmin/L10/L50/L90 ilk 0,5 sn'yi (Fast) veya 3 sn'yi (Slow) hariç tutar. 5 sn'den kısa oturumlar otomatik kaydedilmez.
- NC eğrisi yoktur (güvenilmez değerler); NR, hafızadan aktarılmış ISO R 1996 katsayılarına dayanır.
- **Odyogram tıbbi bir test değildir** ve klinik yorum sağlamaz. Varsayılan RETSPL değerleri (TDH-39) düzenlenebilir ve hafızadan aktarılmıştır. İşitme sorunlarında bir KBB doktoruna veya odyologa başvurun.
- Dosya kipi ilk kanalı kullanır, en çok 60 dakika. Şifreli paketler kabul edilmez.
- Tarayıcı AGC/yankı iptali/gürültü bastırmanın kapatılmasını yok sayabilir; uygulama denetler ve uyarır.

## Gizlilik

Yerel çalışır ve hiçbir şey göndermez. Ses kaydedilmez ve sayfadan çıkmaz; gerçek zamanlı işlenir. Ayarlar, kalibrasyon profilleri ve günlük yalnızca tarayıcınızda `localStorage` içinde (önek `fff.decibel.`) tutulur.

## Desteklenen biçimler

Ses dosyaları: WAV PCM 8/16/24/32 bit ve float 32/64 (kendi ayrıştırıcısı), diğer biçimler tarayıcının kod çözücüsüyle. İçe/dışa aktarma: `.fff.json`; CSV ve JSON dışa aktarma.

## Teknik

- Tek bir `index.html`, harici kitaplık yok, ağ yok. Standart katı CSP (`default-src 'none'`, `fff-kit/lib/csp.mjs` ile yeniden hesaplanan SHA-256 özetli betik, `connect-src 'none'`); CSP uyarlaması gerekmedi.
- Seviye: dBFS RMS (tam ölçekli bir sinüs = −3,01 dBFS); SPL = dBFS + ofset, görüntüleme anında uygulanır.
- Ağırlıklandırmalar: IEC 61672 kutuplarından çift doğrusal biquad'lar, 1 kHz'de 0 dB'e normalleştirilmiş. Zaman: karelerin üstel ortalaması (125 ms / 1 sn).
- Spektrum: kendi radix-2 FFT'si, IEC 61260 10 tabanlı bantlar. Mikrofon: `getUserMedia` + `ScriptProcessorNode` (CSP nedeniyle AudioWorklet kullanılmadı).
- Testler: `node tests/test.mjs` (Playwright, mikrofon üretilmiş WAV dosyalarıyla benzetilir: 1 kHz sinüs, pembe gürültü, darbeler; axe, 360×740 ve 1280×800'de taşma, klavye).

## Üçüncü taraflar

Üçüncü taraf kitaplık veya kaynak yoktur.

## Çeviriler

Varsayılan dil Rumencedir. Fransızca, İtalyanca, İspanyolca, Portekizce, Macarca ve Almanca çeviriler otomatiktir ve ana dili konuşanlarca denetlenmemiştir.

## Lisans

Lisans: MIT — deponun kök dizinindeki `LICENSE` dosyasına bakın

## Geçmiş

- 2.1.0 — 2026-10-31: hub hattıyla (2.0.0) birleştirildi: kişisel gürültü haritası sekmesi, ortak depo kit modülleri; 1.0.1'deki A / C / Z açıklamasını korur.
- 1.0.1 — 2026-10-27: Ölçüm sekmesinde A / C / Z ağırlıklandırmasının sade dille açıklaması (8 dil); README'ye Durum ve Çevrimdışı satırları eklendi; CHANGELOG.md eklendi. 1.0.0'da zaten karşılanmış inceleme maddeleri (referans ses seviyesi ölçerle kalibrasyon sihirbazı, dışa aktarılabilir oturum günlüğü, “kalibre edilmiş ses seviyesi ölçer değildir” uyarısı) değiştirilmedi.
- 1.0.0 — 2026-10-14: ilk sürüm
