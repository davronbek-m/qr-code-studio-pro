# 🎨 QR Code Studio Pro

Zamonaviy, tezkor va rang-barang QR-kodlar yaratuvchi veb-ilova. Hech qanday tashqi serverga bog‘lanmasdan, to‘g‘ridan-to‘g‘ri brauzerda gradient ranglar, tayyor shablonlar va markaziy logotiplar bilan yuqori sifatli (2048px gacha) QR-kodlarni generatsiya qiladi.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

---

## ✨ Asosiy imkoniyatlar

- **6 ta tayyor shablon:** Havola/Matn, Wi-Fi (avtomatik ulanish), Telegram profil, vCard (elektron vizitka), GPS Lokatsiya va Telefon raqami.
- **Ranglar va Gradientlar:** Bitta rang yoki 45° li silliq 2 rangli gradient rejimi, shuningdek 5 ta tayyor rang palitrasi (*Okean, Sunset, Zumrad, Olov, Grafit*).
- **Shaffof fon (Transparent Mode):** Dizaynerlar uchun fonsiz PNG va SVG eksport qilish imkoniyati.
- **Markaziy logotip va tayyor ikonkalar:** O‘z logotipingizni yuklash yoki Telegram, Instagram, YouTube, WhatsApp, Wi-Fi ikonkalarini bir bosishda o‘rnatish.
- **Skanerlanish nazorati (Contrast Checker):** Ranglar orasidagi kontrastni WCAG standarti bo‘yicha tekshirib, kamera o‘qish aniqligi haqida jonli ogohlantirish beradi.
- **Ultra HD Eksport va Nusxalash:** `512px`, `1024px` yoki `2048px` o‘lchamda PNG/SVG yuklab olish hamda bitta tugma bilan buferga (`Copy PNG`) nusxalash.
- **Tarix (LocalStorage):** Oxirgi yaratilgan 6 ta QR-kodni avtomatik saqlash va bir bosishda qayta tiklash.
- **3 tilli interfeys:** O‘zbek (`UZ`), Ingliz (`EN`) va Rus (`RU`) tillarini qo‘llab-quvvatlaydi.

---

## 📂 Loyiha strukturasi

```text
qr-code-studio/
├── index.html   # Asosiy sahifa tuzilishi va boshqaruv paneli
├── style.css    # Zamonaviy Dark UI va mobil moslashuvchan dizayn
├── script.js    # QR generatsiya, kontrast tekshiruvi, LocalStorage va i18n mantiqi
└── README.md    # Loyiha hujjati
