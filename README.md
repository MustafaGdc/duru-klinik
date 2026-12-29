# Duru Klinik

Türkçe ve İngilizce mobil öncelikli bir akıllı klinik arayüzü. Ziyaretçiler dört birimi inceleyebilir, doktor seçebilir ve iki haftalık örnek takvimden randevu planlayabilir. Klinik, portreler, adres ve doktorlar kurgusaldır. Gerçek kişisel bilgi girmeyin. Uygulama randevu kaydetmez ve e-posta göndermez.

**[Canlı siteyi aç](https://duru-klinik.vercel.app/)** · [İngilizce sürüm](https://duru-klinik.vercel.app/index-en.html)

Yerel önizleme [127.0.0.1:4173](http://127.0.0.1:4173/) üzerinden açılır.

## Kurulum ve çalıştırma

Node.js 20 veya daha yeni bir sürüm kullanın. Ek paket gerekmez. Proje klasöründe şu komutu çalıştırın.

```sh
npm start
```

Sadece statik çıktıyı üretmek için `npm run build` yeterlidir. `dist/index.html` dosyasını doğrudan açarsanız form sadece tarayıcıda kontrol edilir. Yerel sunucu veya Vercel üzerinden açıldığında örnek mesaj `/api/contact` adresine gönderilir, doğrulanır ve saklanmaz.

## Yapı

- `build.js` Node.js ile iki dilde sayfaları oluşturur. Dil değiştirici aynı sayfanın diğer dildeki dosyasını açar. Başlıklar, sosyal medya etiketleri, JSON-LD, site haritası, robots.txt ve llms.txt burada üretilir.
- `src/data.js` iki dilde metinleri, hekimleri ve hizmetleri içerir.
- `src/ui.js` ortak menü, kartlar, butonlar ve alt alanı üretir. `src/pages.js` sayfaları birleştirir. `src/forms.js` iletişim ve randevu formlarını içerir.
- `assets/style.css` renkleri, tipografiyi, grid ölçülerini ve responsive düzeni tanımlar. `assets/main.js` etkileşimleri yönetir.
- `api/contact.js` doğrulama için Vercel işlevini içerir. Yerel sunucu aynı doğrulama kuralını kullanır.
- [Görsel, ikon ve font kaynakları ile yapay zekâ kullanım kaydı](KAYNAKLAR.md).

## Vercel

Vercel, GitHub’daki `main` dalına bağlıdır. `vercel.json` derleme komutunu ve çıktı klasörünü tanımlar. Üretim alan adı ortam değişkeninden alınır. Özel bir alan adı kullanılıyorsa tam HTTPS adresi `SITE_URL` olarak ayarlanabilir.

Canlı ana sayfanın 29 Aralık 2026 tarihli mobil Lighthouse ölçümünde performans, erişilebilirlik ve SEO puanları 100 üzerinden 100 çıktı. Sonuçlar cihaz ve ağ koşullarına göre değişebilir.

## Kontroller

- 390 × 844 mobil, 768 px tablet ve 1440 px masaüstü. 320 ile 1440 px arasında sekiz genişlikte taşma kontrolü.
- Tab, Enter ve Esc ile menü, slayt, dil değişimi ve randevu penceresi. Hareketi azaltma tercihi için CSS kuralı.
- Geçersiz alanlar için Türkçe ve İngilizce form mesajları. Adres çubuğundan geçersiz bir yol için özel 404.
- 1440 px tasarımda içerik alanı 1200 px. 12 kolonun her biri 78 px ve araları 24 px. 390 px ekranda her kenarda 20 px boşluk vardır.

## Teslim

Kaynak arşivine `dist`, `node_modules`, `.git` ve `.vercel` klasörlerini eklemeyin. Git geçmişini korumak için GitHub'a proje klasöründeki yerel depodan gönderin. Kaynak arşivi geçmişi içermez.
