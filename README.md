# Staj ve İş İlanı Panosu

**Geliştirici:** Anıl Yılmaz  
**Canlı Site:** https://anilyilmaz1.github.io/webtek-ilan-panosu/

## Adımlarda Yaptıklarım

- **Adım 0:** `webtek-ilan-panosu` reposunu açtım ve GitHub Pages üzerinden yayına aldım.
- **Adım 1:** `header`, `nav`, `main`, `section` ve `footer` etiketleriyle sayfanın temel HTML iskeletini kurdum.
- **Adım 2:** Başvuru formunu HTML5 doğrulama kurallarıyla (`required`, `pattern`, `type="url"`) hazırladım ve sayfa yenilenmeden mesaj göstermesi için `form.js` dosyasını yazdım.
- **Adım 3:** `stil.css` içinde `:root` değişkenleri ve öğrenci numaramdan hesapladığım `--ton: 1` değeriyle sayfa temasını oluşturdum.
- **Adım 4:** İlan kartlarının mobilde tek sütun, geniş ekranda çok sütun görünmesi için CSS Grid kullandım.
- **Adım 5:** `ilanlar.json` dosyasına 2 yeni ilan ekleyip toplam 10 ilanı `fetch` ile çektim ve `#durum` alanıyla yükleme/hata durumlarını yönettim.
- **Adım 6:** `#arama` kutusu ve `#alan` seçim kutusunu birbirine bağlayarak ilanların anlık filtrelenmesini sağladım.
- **Adım 7:** Kartlara eklediğim düğmelerle seçilen ilanların `localStorage` (`basvuracaklarim`) içinde tutulmasını ve başlık yanındaki sayacın güncellenmesini sağladım.
- **Adım 8:** Veri çekme işlevini `veri.js` dosyasına ayırıp ES modülü (`import` / `export`) yapısına geçtim.

## Yapay Zekâ Kullanımı

Adım sıralamasını kontrol etmek, `app.js` içindeki Türkçe küçük harf normalizasyonu ile `localStorage` bozuk veri (`try/catch`) kontrolünü doğrulamak ve `stil.css` grid yapısını gözden geçirmek için yapay zekâdan yararlandım. Tüm değişiklikleri Live Server ve tarayıcı DevTools araçlarıyla test ettim.