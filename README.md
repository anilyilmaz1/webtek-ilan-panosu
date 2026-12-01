# Staj ve İş İlanı Panosu

**Geliştirici:** Anıl Yılmaz  
**Canlı Site:** https://anilyilmaz1.github.io/webtek-ilan-panosu/

## Proje Adımları

- **Adım 0 – Depo ve Yayın:** `webtek-ilan-panosu` deposu oluşturuldu ve GitHub Pages üzerinden yayına alındı.
- **Adım 1 – Anlamsal İskelet:** `header`, `nav`, `main`, `section` ve `footer` etiketleriyle erişilebilir HTML5 sayfa yapısı kuruldu.
- **Adım 2 – Başvuru Formu:** HTML5 doğrulama öznitelikleri (`required`, `type="email"`, `type="url"`, `pattern`) ve `form.js` ile sayfa yenilenmeden çalışan başvuru formu eklendi.
- **Adım 3 – Tema:** `stil.css` içinde `:root` özel değişkenleri ve `hsl()` renk fonksiyonu kullanılarak kişisel tema oluşturuldu.
- **Adım 4 – Duyarlı Izgara:** `repeat(auto-fit, minmax(300px, 1fr))` CSS Grid yapısıyla mobil ve geniş ekranlara uyumlu kart düzeni kuruldu.
- **Adım 5 – Dinamik Veri:** `fetch` ve `async/await` kullanılarak 10 ilanlık `ilanlar.json` dosyasından kartlar dinamik üretildi ve `#durum` üzerinde `data-durum` yönetimi eklendi.
- **Adım 6 – Süzgeç ve Arama:** `#arama` metin girişi ve `#alan` seçim kutusuyla pozisyon, firma ve alana göre anlık filtreleme sağlandı.
- **Adım 7 – Başvuracaklarım Listesi:** Olay delegasyonu ve `localStorage` (`basvuracaklarim`) kullanılarak seçilen ilanların tarayıcıda kalıcı olarak saklanması ve `#liste-sayisi` sayacı eklendi.
- **Adım 8 – ES Modülleri:** Veri getirme işlevi `veri.js` modülüne taşınarak `import` / `export` yapısıyla `app.js` dosyasından ayrıştırıldı.

## Yapay Zekâ Kullanımı

Adımların planlanması, CSS Grid ve `localStorage` hata yakalama (`try/catch`) kontrolleri ile ES modül yapısının doğrulanmasında yapay zekâ desteğinden yararlanıldı; üretilen tüm kodlar Live Server ve tarayıcı geliştirici araçlarıyla test edilerek doğrulandı.