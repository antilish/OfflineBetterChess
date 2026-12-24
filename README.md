# OfflineBetterChess — Bilgisayara Karşı

Tarayıcıda açılan, internet ve kurulum gerektirmeyen bir satranç uygulaması. Tam kurallarla oynanır; yerleşik minimax/alfa-beta motoruyla (Hardcore dahil) bota karşı mücadele edilir. Satranç saati, temalar, ses ve hamle analizi Türkçe arayüzde sunulur.

## Nasıl açılır? (masaüstü)

1. `index.html` dosyasına çift tıklayın (veya tarayıcıda dosyayı açın).
2. Renk, zorluk ve süre seçin.
3. **Maçı Başlat** ile başlayın.

Gerekli dosyalar: `index.html`, `style.css`, `app.js`.

## Telefonda çevrimdışı kullanım

1. Bilgisayarda `tek-dosya.html` dosyasını bulun (tüm CSS/JS gömülü tek dosya).
2. Dosyayı telefona kopyalayın (USB, Bluetooth, e-posta, dosya yöneticisi vb.).
3. Telefonda dosyaya dokunup **Chrome / Safari / Firefox** ile açın.
4. İnterneti kapatarak da oynayabilirsiniz — harici kütüphane veya CDN yok.

İpucu: Dikey ekranda tahta ekrana sığacak şekilde ölçeklenir; paneller alt alta gelir. Dokunmatik için butonlar ve kareler yeterince büyüktür.

## Android uygulaması (APK)

`OfflineBetterChess.apk` dosyası, aynı oyunu içeren kurulabilir bir Android uygulamasıdır (Android 7.0 ve üzeri, internet izni istemez).

1. `OfflineBetterChess.apk` dosyasını telefona kopyalayın (USB, Bluetooth, e-posta vb.).
2. Telefondaki dosya yöneticisinden dosyaya dokunun.
3. "Bilinmeyen kaynaklardan kuruluma izin ver" sorusuna izin verin ve kurun.
4. Ana ekranda **OfflineBetterChess** simgesi (vezir) çıkar; dokunup oynayın. Tamamen çevrimdışıdır.

Kaynak ve yeniden derleme: `android/` klasörü. `index.html`, `style.css` veya `app.js` değiştiğinde önce `node satranc/build-single.mjs` ile `tek-dosya.html` yenilenir. `build.sh` bu dosyayı `android/assets/index.html` olarak kopyalar ve `bash satranc/android/build.sh` yeni APK'yı üretir (JDK 17 ve Android SDK gerekir).

## Ne yapar?

- **Kurallar:** Yasal hamleler, rok, geçerken alma, piyon terfisi, şah / mat / pat, 50 hamle kuralı, üç kez tekrar ve yetersiz materyal beraberesi
- **Kontroller:** Tıkla-oyna veya sürükle-bırak, hamle listesi, geri al, yeni oyun (maç sürerken sayfa içi onay), **Pes et**, **Beraberlik teklif et**, **Maçı Başlat** (saat ve oyun bu düğmeyle başlar)
- **Kayıtlı oyun:** Yarım kalan maç cihazda saklanır; açılışta **Devam et** ile tahta, sıra, rok, en passant, süreler, hamle listesi ve geri alma geçmişi geri gelir
- **Bot:** Kolay / orta / zor / **Hardcore** (derin arama + quiescence; “Bot düşünüyor…” ile UI donmaz)
- **Saat:** 1+0, 2+1, 3+0, 3+2, 5+0, 5+3, 10+0, 15+10, 20+0 veya sınırsız; süre bitince kayıp (süresi bitenin rakibinde mat etme materyali yoksa sonuç beraberlik)
- **Özelleştirme:** 9 uygulama teması (varsayılan Okyanus; Gece, Gündüz, Okyanus, Orman, Gül, Kum, Lavanta, Buz, Kömür), 9 taş takımı (Klasik, Dolgun, Kontur, Rozet, Minimal, Kutu, Harf, Kabartma, Şampiyon), 11 tahta teması, tahta boyutu kaydırıcısı (%50–%160), arka plan fotoğrafı, koordinatlar, tahtayı çevir, Web Audio tık sesleri; tercihler `localStorage` ile hatırlanır
- **Giriş ekranı:** Açılışta sade bir karşılama ekranı; “Ali Deniz tarafından yapıldı” yazısı burada yer alır. İlk açılışta dil (Türkçe / English) ve isim sorulur; sonraki girişlerde üstte “Hoş geldiniz, isim” yazar. Yarım kalan maç varsa **Devam et** düğmesi görünür
- **Analiz:** Değerlendirme, kalite sınıflaması, oyun sonu raporu; en iyi hamle gizlidir, **İpucu** düğmesine basınca gösterilir
- **Arayüz:** Türkçe ve İngilizce, mobil uyumlu; alttaki sayfa çubuğuyla **Oyun** ve **Ayarlar** sayfaları arasında geçilir (dil, temalar, tahta boyutu, fotoğraf, koordinat, ses ve tahtayı çevir Ayarlar sayfasındadır)

## Lisans

Bu proje **GPL-3.0-or-later** lisansı ile açıktır. Lisans metni: `LICENSE`.
Telif hakkı (C) 2026 Ali Deniz.

## F-Droid ve açık kaynak depo

F-Droid'e başvuru için kaynak kodun herkese açık bir Git deposunda olması gerekir
(ör. GitHub). Depoda bulunan F-Droid dosyaları:

- `LICENSE`: GPL-3.0 lisans metni
- `fastlane/metadata/android/en-US/`: kısa ve uzun açıklama, 512 px ikon, telefon ekran görüntüleri, sürüm notları (`changelogs/15.txt`)
- `fdroid/com.alideniz.offlinebetterchess.yml`: fdroiddata deposuna eklenecek derleme tarifi
- `android/build-fdroid.sh`: F-Droid derleme sunucusunun kullandığı Linux betiği (imzasız APK üretir)
- `android/make-single.pl`: `tek-dosya.html` dosyasını kaynaktan üreten Perl betiği (F-Droid tarafında Node gerekmez)

Linux'ta derleme (imzasız APK):

```bash
ANDROID_HOME=/yol/android-sdk bash android/build-fdroid.sh
# çıktı: android/build/OfflineBetterChess-unsigned.apk
```

Gerekli: JDK 17+, Android SDK (`platforms;android-34`, `build-tools;34.0.0`), perl.

F-Droid sürümü F-Droid'in kendi imzasıyla imzalanır. Bu yüzden telefonda kurulu
APK dosyasının üstüne kurulamaz; önce eski sürüm kaldırılmalıdır.

Depo: <https://github.com/antilish/OfflineBetterChess>
Paket adı: `com.alideniz.offlinebetterchess`

## Zorluklar

| Seviye    | Arama                         | Davranış                                      |
|-----------|-------------------------------|-----------------------------------------------|
| Kolay     | Derinlik 1                    | Kısa düşünme, rastgele sapma                  |
| Orta      | Derinlik 2                    | Orta düşünme, hafif sapma                     |
| Zor       | Derinlik 3                    | Daha uzun düşünme, en iyi hamleye yakın       |
| Hardcore  | İteratif 4–5 + quiescence     | Belirgin şekilde daha güçlü; ~3–8 sn (≤10 sn) |

## Sürüm 2.4'te eklenenler (özet)

- **Arayüz**: Chess.com tarzı varsayılan görünüm (koyu gri zemin, yeşil tahta ve yeşil düğmeler); eski Okyanus teması kullananlar bir kez yeşil temaya taşınır
- **Hızlı Oyun kartları**: Bullet (1+0, 2+1), Blitz (3+0, 3+2, 5+0, 5+3), Hızlı (10+0, 15+10), Klasik (20+0) ve Sınırsız; karta dokununca süre seçilir
- **Yeni uygulama simgesi**: at yerine vezir (launcher ve mağaza ikonu)
- **Geri alma ayarı**: kapatıldığında açıkta kalacak taş için "Yine de oyna / Vazgeç" sorusu da sorulmaz
- **Performans**: taş hareketi anında çizilir; hamle analizi ve eğitmen yorumu animasyondan sonra yapılır. Seçim işaretleri tahtayı yeniden kurmaz, geri alma geçmişi daha az kopya tutar
- Açılış ekranına ve üst başlığa vezir logosu eklendi

## Sürüm 2.3'te eklenenler (özet)

- **Eğitmen Modu**: Deniz (oyunun yapımcısı) tahtanın üstünde konuşur; selamlar, iyi hamleyi över, hatalarda yorum yapar, laf sokar, oyun sonunda tebrik eder veya rövanş ister
- Deniz'in avatarı `deniz.png`; dosya yüklenemezse gömülü kopya, o da olmazsa baş harf gösterilir
- Eğitmen listesi `COACHES` dizisinde; yeni eğitmen eklemek için yeni kayıt eklenir
- **Tam ekran maç görünümü**: maç başlayınca yalnız Deniz, tahta ve maç çubuğu görünür; Ayarlar > Maç Görünümü'nden veya maç çubuğundaki "Küçük ekran / Tam ekran" düğmesiyle açılıp kapanır
- **Maç çubuğu**: önceki/sonraki hamleye bakma, geri al, ipucu, yeni oyun, pes et, ekran ve ayarlar düğmeleri
- **Geri alma önerisi** yalnız vezir, kale, at veya fil kaybında ve patta sorulur; Ayarlar > Maç Görünümü'nden kapatılabilir
- Açıkta kalma uyarısı yalnız at, fil, kale ve vezir için verilir; piyon için verilmez
- Deniz her hamlede farklı bir replik kullanır (iyi hamle, bot hamlesi, hata, geri alma)
- Taş animasyonu ayrı bir katmanda çalışır; rokta kale de kayar, alınan taş söner
- Performans: şah kontrolü tahta çiziminde bir kez yapılır, hamle değerlendirmesi hafifletildi, saat saniye değişince güncellenir

## Sürüm 1.8'de eklenenler (özet)

- Yarım kalan maç otomatik kaydedilir; açılışta **Devam et** düğmesiyle tahta, sıra, rok, en passant, süreler, hamle listesi ve geri alma geçmişi geri yüklenir
- Üç kez tekrar ve yetersiz materyal beraberesi eklendi; süre bittiğinde rakibin mat etme materyali yoksa sonuç beraberlik olur
- Maç sürerken **Yeni Oyun**'a basılınca sayfa içinde onay penceresi açılır
- **Pes et** ve **Beraberlik teklif et** düğmeleri eklendi (bot, gerideyse ya da oyun uzun ve dengeliyse teklifi kabul eder)
- En iyi hamle önerisi gizlendi; yalnızca **İpucu** düğmesine basınca görünür
- Alta sayfa değiştirme çubuğu eklendi: **Oyun** ve **Ayarlar** (2. sayfa); görünüm ayarları Ayarlar sayfasına taşındı
- 9. taş takımı **Şampiyon** (düz dolgulu SVG taşlar) ve genişletilmiş hamle kalitesi (En iyi, Çok iyi, İyi, Normal, Eksik, Hata, Büyük hata)
- Yeni yazılar Türkçe ve İngilizce

## Sürüm 1.7'de eklenenler (özet)

- Uygulama adı her yerde **OfflineBetterChess**: paket adı `com.alideniz.offlinebetterchess`, APK adı `OfflineBetterChess.apk`, depo adı `OfflineBetterChess`
- Tahta boyutu ayarı: Görünüm kartındaki kaydırıcı ile tahta küçültülüp büyütülebilir; taşlar ve koordinatlar tahtayla birlikte ölçeklenir, seçim hatırlanır
- İlk açılışta dil seçimi (Türkçe / English) ve isim sorma
- Girişte üstte “Hoş geldiniz, isim” yazısı
- İngilizce arayüz desteği; dil Görünüm kartından değiştirilebilir
- Maçı Başlat düğmesi: tahta hazır gelir; saat ve oyun bu düğmeyle başlar
- İlk açılışta varsayılan tema Okyanus (uygulama ve tahta)
- Tahta geliştirildi: çerçeve, daha büyük taşlar, belirgin seçim, son hamle, şah ve yasal hamle işaretleri
- Giriş ekranı: sade başlık, “Ali Deniz tarafından yapıldı” yazısı ve Başla düğmesi (emoji ve parlayan öğe yok)
- Taş animasyonu: hamle eden taş (ve rokta kale) hedef kareye kayar; alınan taş söner
- 8 taş takımı: Klasik, Dolgun, Kontur, Rozet, Minimal, Kutu, Harf, Kabartma
- 9 uygulama teması: Gece, Gündüz, Okyanus, Orman, Gül, Kum, Lavanta, Buz, Kömür
- 11 tahta teması: Turuncu, Ahşap, Orman, Arduvaz, Nane, Okyanus, Gül, Kum, Gece Mavisi, Mermer, Ceviz
- Arka plan fotoğrafı: cihazdan görsel seçme, kaldırma ve hatırlama (APK'da dosya seçici desteklenir)
- 20+0 süre seçeneği
- Arayüz sadeleştirildi: düz kartlar, gölgesiz düğmeler, ışıma ve süsleme yok
- `build-single.mjs`: tek dosyalık sürümü tek komutla üretir

## Sınırlar

- Hardcore bile turnuva motoru (Stockfish vb.) değildir.
- Analiz hızlı sezgisel değerlendirmeye dayanır.
- Beraberlik teklifini bot kendi konum değerlendirmesine göre kabul veya reddeder.
- Kayıtlı oyun cihazda tek oyun olarak tutulur (`localStorage`).
- Çevrimdışı tek cihaz içindir; çevrimiçi çok oyunculu yok.

## Test notları

- `node --check app.js` ile sözdizimi doğrulanabilir.
- `tek-dosya.html` içinde `<style>` ve `<script>` gömülü olmalı; `style.css` / `app.js` referansı olmamalı.
- Tarayıcıda yeni oyun, saat, Hardcore (“Bot düşünüyor…”), tema/taş değişimi ve geri al deneyin.
