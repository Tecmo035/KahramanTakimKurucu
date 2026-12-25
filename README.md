# Kahraman Takım Kurucu 🛡️

DOT311 Mobil Uygulama Geliştirme I dersi için hazırladığım final projesi.

Bu uygulamada internetten gelen kahraman karakterlerini inceleyip kendi takımımı kurabiliyorum. Karakterleri arayıp rollerine göre filtreleyebiliyor, detaylarına bakıp takıma ekleyebiliyorum. Takımın puanı otomatik hesaplanıyor ve uygulama kapansa bile takım kayıtlı kalıyor.

---

## Ben kimim?

- **Ad Soyad:** Muhammed Emin Coşkun
- **Öğrenci No:** 241000110381

---

## Benim kuralım

Hoca her öğrenciye numarasının son hanesine göre farklı bir kural verdi. Benim son hanem **1**, bu yüzden:

- Takımıma en fazla **3** karakter alabiliyorum.
- Ağırlıklı statım **power** (güç).

Takım puanını şöyle hesaplıyorum:

> takımdaki herkesin 4 stat toplamı + takımdakilerin power toplamı

Mesela takımda Aelthos, Lyra ve Ignis varsa:

| | Power | Defense | Magic | Speed | Toplam |
|---|---|---|---|---|---|
| Aelthos | 60 | 95 | 20 | 30 | 205 |
| Lyra | 85 | 30 | 40 | 90 | 245 |
| Ignis | 90 | 20 | 100 | 50 | 260 |
| **Toplam** | **235** | | | | **710** |

Takım puanı = 710 + 235 = **945**

---

## Uygulamada neler var?

- **Karşılama ekranı:** Uygulamanın arması, adı ve "Takımını Kur" butonu var.
- **Karakter listesi:** Karakterler kart olarak listeleniyor. Ada göre arama ve role göre filtre birlikte çalışıyor, takımdakilerde "Takımda" yazıyor.
- **Karakter detayı:** Görsel, açıklama ve renkli stat barları var. Buradan takıma ekleyip çıkarıyorum, takım doluysa buton pasif oluyor.
- **Takımım:** Takımdaki karakterler, "Çıkar" butonları ve takım puanı görünüyor. Takım boşsa mesaj çıkıyor.

---

## Derste öğrendiklerimi nerede kullandım?

- Karakterleri `useEffect` içinde `fetch` ile bir kere çekiyorum. Veri gelene kadar "Yükleniyor..." yazıyor, hata olursa "Tekrar Dene" butonu çıkıyor.
- `Button`, `CharacterCard` ve `StatBar`'ı ayrı bileşen olarak yazdım, her yerde aynısını kullanıyorum.
- Listeyi `FlatList` ile gösteriyorum. Arama için `TextInput`, rol butonları için `Pressable` kullandım.
- Karşılama ve detay ekranı Stack ile, Karakterler ve Takımım sekmeleri Tab ile açılıyor. Detaya sadece `id` gönderiyorum.
- Takımı Context ile bütün ekranlarda ortak kullanıyorum, AsyncStorage ile kaydediyorum.

---

## Uğraştığım sorunlar

- Hocanın verdiği verideki bazı görsellerin linki açılmıyordu. Veriyi elle değiştirmek yasak olduğu için görsel yüklenmezse kartta karakterin baş harfini gösterdim.
- İlk kurulumda `npm install` hata verdi (`package-lock.json` bozulmuştu). Dosyayı silip baştan kurunca düzeldi.

---

## Tasarım

Figma: https://www.figma.com/design/a45R97l1ehGmZYrAY36GBy

### Figma ekranları

| Karşılama | Karakter Listesi | Karakter Detay |
|---|---|---|
| <img src="docs/figma/1-karsilama.png" width="220"> | <img src="docs/figma/2-liste.png" width="220"> | <img src="docs/figma/3-detay.png" width="220"> |

| Takım Dolu | Takımım | Takımım (boş) |
|---|---|---|
| <img src="docs/figma/4-detay-takim-dolu.png" width="220"> | <img src="docs/figma/5-takimim.png" width="220"> | <img src="docs/figma/6-takimim-bos.png" width="220"> |
### Uygulama ekranları

| Karşılama | Karakter Listesi | Karakter Detay |
|---|---|---|
| <img src="docs/uygulama/1-karsilama.png" width="220"> | <img src="docs/uygulama/2-liste.png" width="220"> | <img src="docs/uygulama/3-detay.png" width="220"> |

| Takım Dolu | Takımım | Takımım (boş) |
|---|---|---|
| <img src="docs/uygulama/4-detay-takim-dolu.png" width="220"> | <img src="docs/uygulama/5-takimim.png" width="220"> | <img src="docs/uygulama/6-takimim-bos.png" width="220"> |
---

## Nasıl çalıştırılır?

```bash
npm install
npx expo start
```

Sonra telefonda Expo Go ile QR kodu okutabilir ya da `w` tuşuna basıp tarayıcıda açabilirsiniz.

---

## Yapay zekâ kullanımı

Projenin kodlarını Claude (yapay zekâ) yazdı ve projeye ekledi. Ben her adımda kodları inceledim, uygulamayı çalıştırıp kontrol ettim. Kurulumda çıkan hataları çözmek için Claude'dan yardım aldım.Bu README'yi tek başıma hazırladım.
     
