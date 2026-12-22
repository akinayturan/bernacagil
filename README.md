# Berna & Çağıl — bernacagil.com

Eski **bernacagil.com** sitesinin 18 Eylül 2018 tarihli yedeğinden (`backup-9.18.2018_14-16-16_bernacagil.tar.gz`) kurtarılan içerikle hazırlanmış, [Vercel](https://vercel.com)'de yayınlanabilen bağımsız statik düğün davetiyesi sitesi.

**Canlı:** <https://bernacagil.vercel.app>

![Site önizleme](docs/onizleme.jpg)

## İçerik

- Orijinal davetiye görselleri (`assets/hero-1.jpg`, `assets/hero-2.jpg`) ve süsleme görseli (`assets/wedding-frame.png`) yedekten alındı.
- Metinler orijinal siteden ve davetiye kartından korundu: **Berna & Çağıl**, “Evlendik... Mutluyuz...”, aile isimleri, davetiye bilgileri (16 Temmuz 2016, Montania Hotel, Mudanya / Bursa) ve aile iletişim numaraları.
- Orijinal jQuery / ThemeMascot şablonu yerine hafif ve bağımsız bir HTML + CSS + JS sayfası kullanıldı.
- Yazı tipleri (Playfair Display, Great Vibes, Open Sans) Google Fonts'tan indirilip proje içinde barındırıldı (self-host); harici istek yoktur.

## Yapı

```text
.
├── index.html              # Tek sayfalık davetiye sitesi
├── styles.css              # Tasarım ve duyarlı düzen
├── main.js                 # Hero slaytları ve lightbox
├── favicon.svg
├── vercel.json             # Güvenlik başlıkları ve önbellek ayarları
├── assets/                 # Görseller, OG görseli, ikonlar
├── fonts/                  # Self-host yazı tipleri
└── docs/onizleme.jpg       # README önizleme görseli
```

## Yerel önizleme

```bash
npx serve .
```

veya

```bash
python3 -m http.server 8000
```

Ardından <http://localhost:8000> adresini açın.

## Vercel'de yayınlama

Proje derleme adımı gerektirmeyen saf bir statik sitedir; Vercel ayar gerektirmez.

```bash
npx vercel --prod
```

İlk dağıtımda Vercel projeyi otomatik olarak tanır ve `index.html` dosyasını sunar. Özel alan adı (örn. `bernacagil.com`) eklenecekse Vercel panelindeki **Domains** bölümünden bağlanabilir.

## Kaynak ve teşekkür

- İçerik yedeği: `../bernacagil/backup-9.18.2018_14-16-16_bernacagil.tar.gz`
- Orijinal tema: ThemeMascot — *Perfect Wedding* (yedekteki statik dosyalardan yalnızca gerekli görseller alındı).
- Yazı tipleri: Playfair Display, Great Vibes, Open Sans (SIL Open Font License).
