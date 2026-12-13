# DersCanlı

Türkçe konuşmayı takip eden üçüncü sınıf akıllı tahta prototipi. Öğretmen konu seçmeden anlatabilir. Dokuz hazır akış tarayıcıda çalışır. İsteğe bağlı OpenAI bağlantısı diğer konularda yeni bir çizim hazırlayabilir.

## Hemen deneyin

1. GitHub'da **Code → Download ZIP** ile [projeyi indirin](https://github.com/emredaglar/ders-canli/archive/refs/heads/main.zip). ZIP dosyasının tamamını bir klasöre çıkarın.
2. **index.html** dosyasını güncel masaüstü Chrome ile açın. **Örnek dersi oynat** düğmesi konuşma olmadan çalışır. Yazılı anlatıma “Bulutlar oluşuyor” ve ardından “Yağmur yağmaya başlıyor” yazın.
3. Sesli anlatım için tercihen aşağıdaki yerel sunucuyu başlatın. **Derse başla** düğmesine basıp mikrofon izni verin. Tarayıcının konuşma tanıma hizmeti bağlantı gerektirebilir. Dosyadan açıldığında izin verilmiyorsa yerel sunucuyu kullanın.

### Yerel sunucu

Node.js 22.9 veya üzeri kurulu olmalı. Proje klasöründe terminal açın.

```sh
npm test
npm start
```

[Akıllı tahtayı açın](http://127.0.0.1:3000). Temel kullanım için paket kurulumu veya API anahtarı gerekmez. Sunucu yalnızca bu cihazdan bağlantı kabul eder. Okul ağına veya internete doğrudan açmayın.

## Örnek anlatımlar

| Akış | Söylenebilecek cümleler |
| --- | --- |
| Su döngüsü | Güneş denizdeki suyu ısıtır. Su buharlaşır. Bulutlar oluşuyor. Damlalar birleşiyor. Yağmur yağıyor. Sular tekrar denize ulaşıyor. |
| Eşit paylaşma | 12 tane elma var. Bunları üç kişiye dağıtalım. Her birine kaç elma düştü? Her birine dört elma düştü. |
| Gece ve gündüz | Dünya kendi ekseni etrafında döner. Güneşe dönük yüzünde gündüz olur. Diğer yüzünde gece olur. |
| Trafik | Kırmızı ışık yanıyor. Sarı ışık yanıyor. Yeşil ışık yanıyor. |
| Türkçe | Okul ve mektep eş anlamlı sözcüklerdir. |
| Kesirler | Pizzayı iki eş parçaya bölelim. Dörtte birini alalım. |
| Yönler | Pusulada kuzeyi bulalım. Güneş doğudan doğar. |
| İngilizce | Kedi İngilizcede cat demektir. |
| Bitki | Tohum ekelim. Tohum çimleniyor. Yapraklar çıkıyor. Çiçek açıyor. |

Hazır paylaşma motoru 1–36 nesneyi 2–6 eşit gruba ayırır. Elma, portakal, top, kalem ve yıldız desteklenir. Tam bölünmeyen sayılarda eşitlik üretmez. Soru, olumsuzluk ve koşul ifadelerini tanımak için Türkçe kurallar kullanır. Bu kurallar her cümleyi anlayamaz. Cümleleri kısa tutun.

**Dondur** animasyonu durdurur ve yeni cümleleri atlar. Mikrofonu ayrıca kapatın. **Geri al** önceki sahneyi getirir. **Temizle** tahtayı ve kısa konuşma bağlamını temizler. **Küçük pencere** destekleniyorsa her zaman üstte bir görüntü açar. Aksi hâlde tarayıcıda ayrı pencere açar. PDF ile yan yana kullanırken ana sekmeyi açık tutun.

## İsteğe bağlı hizmetler

`.env.example` dosyasını `.env` olarak kopyalayın. Yalnızca kullanacağınız hizmetin değerlerini girin ve sunucuyu yeniden başlatın. Anahtarları kaynak koduna veya GitHub'a koymayın.

- Azure Speech için önce `npm install` çalıştırın. `AZURE_SPEECH_KEY` ve `AZURE_SPEECH_REGION` değerlerini girin. Bölge değeri örneğin `westeurope` olabilir. Sunucu kısa süreli konuşma belirteci sağlar. İstemci belirteci sekiz dakikada bir yeniler. Ayar yoksa tarayıcıdaki Web Speech API kullanılır.
- OpenAI için `OPENAI_API_KEY` girin. Hesabın yapılandırılmış metin, görsel inceleme, moderasyon ve görsel üretim modellerine erişebilmesi gerekir. Tanınmayan cümle ile önceki dört cümleye kadar bağlam gönderilir. Model desteklenen bir sahne seçebilir veya yeni bir çizim isteyebilir. Girdi ve görsel moderasyonu ile ikinci bir konu ve yaş kontrolünden geçmeyen çizim gösterilmez. Otomatik kontroller doğruluğu garanti etmez. Yeni anlatım başladığında eski istek iptal edilir. Uzun süren çizimler bu nedenle ekrana ulaşmayabilir. İstekler ücretli olabilir. Sunucu en fazla 20 saniyede bir yeni çizim başlatır. Altı çizime kadar bellekte tutar.
- İsteğe bağlı, öğretmen tarafından incelenmiş kısa MP4 dosyalarını `clips` klasörüne koyun. Örneğin `clips/water-4.mp4` yağış sahnesinde sessiz oynar. Kullanılabilecek adlar `server.cjs` içindeki sahne kimliği ile sıfırdan başlayan aşama numarasıdır. Sunucuyu yeniden başlatın. Küçük pencere temel animasyonu göstermeye devam eder. Video dosyaları veya canlı video üretimi bu sürüme dahil değildir.

## Gizlilik ve pilot deneme

Uygulama ses veya konuşma metni için kalıcı kayıt oluşturmaz. Tarayıcının konuşma sağlayıcısı, Azure veya OpenAI devredeyse ilgili veriler cihaz dışında işlenebilir. Sağlayıcı saklama koşullarını, okul onaylarını ve KVKK yükümlülüklerini dersten önce değerlendirin. Yaka mikrofonu kullanın ve öğrenci bilgilerini paylaşmayın. Dersi bitirince mikrofonu kapatıp sayfayı kapatın.

`npm test` örnekleri, aritmetik sınırları, sahne üretimini, taklit edilen arayüz işlemlerini ve sahte servis yanıtlarını sınar. Canlı hizmet çağrısı yapmaz. Pilot öncesinde gerçek tahtada izin reddini, internet kesintisini, PDF yanında pencereyi ve 40 dakikalık konuşmayı deneyin. Hedefler hazır sahnelerde ilk tepkinin ortanca değeri 1,5 saniyenin altında, yüzde 95'lik dilimi 3 saniyenin altında, doğru görselleştirme en az %90 ve 10 dakikada en fazla bir gereksiz geçiştir. Bunlar ölçülmüş sonuçlar değildir.
