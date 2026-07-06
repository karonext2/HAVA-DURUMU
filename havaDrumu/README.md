# 🌦️ Şık ve Modern Hava Durumu Uygulaması

Bu proje, minimalist ve göz alıcı bir kullanıcı arayüzüne sahip, oldukça hafif ve modern bir hava durumu web uygulamasıdır. **Glassmorphism (buzlu cam etkisi)** tasarımı, yumuşak mikro animasyonlar ve hava durumuna göre dinamik olarak değişen arka plan renkleri ile tasarlanmıştır.

Uygulama, hem **hazır tanıtım verileriyle (Mock Mode)** kurulumsuz çalışabilir hem de istenirse **gerçek zamanlı veriler (Live Mode)** için OpenWeatherMap API'sine bağlanabilir.

---

## ✨ Özellikler

*   **Premium Tasarım:** Modern yazı tipleri (Google Fonts - Outfit) ve Lucide simgeleriyle zenginleştirilmiş buzlu cam (glassmorphic) arayüzü.
*   **Dinamik Arka Planlar:** Hava durumuna bağlı olarak değişen temalar (Güneşli, Gece, Bulutlu, Yağmurlu, Karlı, Fırtınalı).
*   **Çift Çalışma Modu:**
    *   **Tanıtım Modu (Varsayılan):** API anahtarı olmadan anında test edilebilir. Popüler şehirleri (İstanbul, Ankara, İzmir, Londra, Tokyo, New York, Paris vb.) aratarak tüm durum geçişlerini deneyimleyebilirsiniz.
    *   **Gerçek Zamanlı Mod:** Ücretsiz OpenWeatherMap API anahtarınızı ekleyerek dünya üzerindeki tüm şehirlerin anlık hava durumunu çekebilirsiniz.
*   **Hassas Metrikler:** Sıcaklık, hissedilen sıcaklık, nem oranı, rüzgar hızı ve basınç bilgileri.
*   **Responsive:** Mobil cihazlar, tabletler ve masaüstü ekranlar için tam uyumlu ve esnek tasarım.
*   **Güvenli Depolama:** API anahtarınız tarayıcınızın `localStorage` alanında güvenle tutulur, sayfayı yenileseniz de kaybolmaz.

---

## 📂 Dosya Yapısı

```text
havaDrumu/
│
├── index.html     # Uygulamanın HTML5 iskeleti ve semantik yapısı
├── style.css      # Glassmorphism tasarımı, renk geçişleri ve animasyonlar
├── app.js         # API yönetimi, arama mantığı ve dinamik tema güncellemeleri
└── README.md      # Proje kullanım kılavuzu (Bu dosya)
```

---

## 🚀 Başlangıç

Projeyi çalıştırmak için herhangi bir kurulum yapmanıza gerek yoktur:

1.  Proje klasörünü bilgisayarınıza indirin.
2.  `index.html` dosyasına çift tıklayarak tarayıcınızda (Chrome, Edge, Safari vb.) doğrudan açın.
3.  Arama çubuğuna **İstanbul**, **Ankara**, **London** veya **New York** gibi şehirler yazarak tanıtım modunu hemen test edin.

---

## 🔑 Gerçek Zamanlı Verileri Aktifleştirme (API Ayarı)

Uygulamanın gerçek dünya verileriyle çalışmasını istiyorsanız şu adımları takip edin:

1.  [OpenWeatherMap](https://openweathermap.org/) sitesine ücretsiz üye olun.
2.  Profilinizden ücretsiz bir **API Key (API Anahtarı)** oluşturun (aktive olması 10-15 dakika sürebilir).
3.  Uygulamanın sağ üst köşesinde bulunan **Ayarlar (Dişli çark) ⚙️** simgesine tıklayın.
4.  API anahtarınızı yapıştırın ve **Kaydet** butonuna basın.
5.  Artık arama çubuğunda arattığınız her gerçek şehir için canlı veriler yüklenecektir!
6.  Tekrar Tanıtım moduna dönmek isterseniz ayarlar panelinden **Anahtarı Sil** seçeneğini kullanabilirsiniz.

---

## 🎨 Tasarım Detayları & Özelleştirme

*   **Yazı Tipleri:** Google Fonts üzerinden **Outfit** fontu yüklenmiştir.
*   **Renkler & Temalar:** `style.css` dosyasındaki `body.weather-...` sınıfları sayesinde hava durumu değiştikçe arka plan renkleri CSS geçiş efektiyle (gradient transition) yumuşak bir şekilde değişir.
*   **Simgeler:** Modern ve temiz çizgilere sahip [Lucide Icons](https://lucide.dev/) kütüphanesi CDN üzerinden entegre edilmiştir.
