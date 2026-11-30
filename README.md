# Staj ve İş İlanı Panosu

Web Teknolojileri dersi kapsamında geliştirilen; anlamsal HTML5 iskeleti, CSS özel değişkenleri, duyarlı (responsive) CSS Grid düzeni, istemci tarafı form doğrulaması ve JSON tabanlı dinamik ilan filtreleme özelliklerine sahip tek sayfalık web uygulamasıdır.

## Canlı Önizleme

- **GitHub Pages:** https://anilyilmaz1.github.io/webtek-ilan-panosu/

## Özellikler

- **Anlamsal Yapı ve Erişilebilirlik:** `header`, `nav`, `main`, `section`, `footer` etiketleri ve ekran okuyucu uyumlu `role="status"` bildirim alanları.
- **Kişiselleştirilmiş Tema:** `:root` üzerinde tanımlı `--ton` ve `hsl()` renk değişkenleri ile tutarlı renk paleti.
- **Duyarlı Izgara (Responsive Grid):** `repeat(auto-fit, minmax(300px, 1fr))` kuralı ile mobil, tablet ve masaüstü ekranlara otomatik uyum.
- **Dinamik Veri ve Filtreleme:** `fetch` API ile `ilanlar.json` dosyasından asenkron veri çekme, metin araması ve alana göre anlık filtreleme.
- **HTML5 Form Doğrulaması:** `required`, `type="email"`, `pattern` ve `type="url"` kuralları ile tarayıcı tabanlı doğrulama.

## Dosya Yapısı

- `index.html`: Sayfa iskeleti, filtreleme alanı ve başvuru formu.
- `stil.css`: Renk değişkenleri, duyarlı ızgara düzeni ve form stilleri.
- `app.js`: JSON verisini yükleme, güvenli DOM oluşturma ve filtreleme mantığı.
- `form.js`: Başvuru formu gönderim ve geri bildirim yönetimi.
- `ilanlar.json`: Örnek staj ve iş ilanları veri kaynağı.

## Yerelde Çalıştırma

`fetch` API güvenlik politikaları (CORS) nedeniyle projenin bir yerel sunucu üzerinden açılması gerekir:

1. Depoyu klonlayın: `git clone https://github.com/anilyilmaz1/webtek-ilan-panosu.git`
2. Klasörü VS Code ile açın ve **Live Server** eklentisi üzerinden **Go Live** seçeneğini çalıştırın.