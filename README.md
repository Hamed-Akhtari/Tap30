<div align="center">
  
# 🚖 وب سایت تپسی 🚖 
**رابط کاربری ریسپانسیو و مدرن شبیه‌سازی شده از وبسایت [تپسی](https://tapsi.ir)**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Responsive](https://img.shields.io/badge/Responsive-Design-2ea44f?style=for-the-badge)](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design)

</div>

![Image](screenshots/Tapsi-responsive-mockup.jpg)

🖼️ پیش‌نمایش پروژه

<div align="center">

| 🖥️  [نمای دسکتاپ](screenshots/desktop-full.jpeg) | 📱 [نمای تبلت](screenshots/tablet-full.jpeg) | 📱 [نمای موبایل](screenshots/mobile-full.jpeg) |
| ---------------- | ---------------- | ---------------- |

  | 🎬  [نمایش زنده (دسکتاپ)](screenshots/desktop-demo.gif) | 🎬 [نمایش زنده (موبایل)](screenshots/mobile-demo.gif) |
| ---------------- | ---------------- | 

</div>

## ✨ ویژگی‌های اصلی

✅ **طراحی کاملاً ریسپانسیو** - سازگار با تمام دستگاه‌ها

✅ **منوی همبرگری تعاملی** - با انیمیشن‌های نرم

✅ **سکشن‌های مدرن** - شامل Hero Section، خدمات، امکانات و ...

✅ **کارت‌های سرویس** - با hover effects زیبا

✅ **فرم جستجو** - شبیه‌سازی فرم اصلی تاپسی

✅ **فوتر کامل** - با لینک‌های مفید و اطلاعات تماس

✅ **بهینه‌سازی performance** - لود سریع و smooth animations

## 🏗️ ساختار پروژه

```
Tapsi-UI/
├── 📄 index.html              # HTML فایل اصلی
├── 📁 css/                    # استایل‌های پروژه
│   ├── styles.css              # استایل‌های اصلی
│   ├── fonts.css               # فونت‌های سفارشی
├── 📁 js/                     # اسکریپت‌های جاوااسکریپت
│   └── main.js                 # منطق تعاملی
├── 📁 assets/                 # تصاویر و آیکون‌ها
│   ├── images/                 # عکس‌های پروژه
│   ├── fonts/                  # فونت‌های پروژه
├── 📁 screenshots/            # عکس‌های نمونه
└── 📄 README.md               # مستندات پروژه
```

## 🛠️ تکنولوژی‌های استفاده شده

<div dir="rtl" align="center">

| تکنولوژی         | کاربرد                                |
| ---------------- | ------------------------------------- |
| **HTML5**        | ساختار سمتانتک و semantic markup      |
| **CSS3**         | استایل‌دهی، flexbox، grid، animations |
| **JavaScript**   | تعاملات دینامیک و منوها               |
| **Font Awesome** | آیکون‌های زیبا                        |
| **Google Fonts** | تایپوگرافی مدرن                       |

</div>

## 📱 سازگاری مرورگرها

✅ مرورگر Chrome (جدیدترین نسخه)

✅ مرورگر Firefox (جدیدترین نسخه)

✅ مرورگر Safari (جدیدترین نسخه)

✅ مرورگر Edge (جدیدترین نسخه)

## 🎯 اهداف پروژه

این پروژه با اهداف زیر توسعه داده شده:

1. تمرین مهارت‌های HTML/CSS پیشرفته
2. پیاده‌سازی طراحی‌های ریسپانسیو
3. شبیه‌سازی یک وبسایت واقعی و پرکاربرد
4. ایجاد نمونه کار حرفه‌ای

## 🧪 چالش‌ها و راه‌حل‌ها

<div dir="rtl" align="center">

| چالش               | راه‌حل پیاده‌سازی شده                             |
| ------------------ | ------------------------------------------------- |
| ریسپانسیو کردن منو | استفاده از media queries و JavaScript برای toggle |
| ترازبندی کارت‌ها   | استفاده از CSS Grid و Flexbox                     |
| انیمیشن‌های نرم    | transitionهای CSS و keyframes                     |
| بهینه‌سازی تصاویر  | استفاده از فرمت‌های بهینه و lazy loading          |
| سازگاری مرورگرها   | vendor prefixes و fallbackها                      |

</div>

## 📈 نکات فنی برجسته

۱. طراحی ریسپانسیو:

```css
/* Mobile First Approach */
@media (min-width: 768px) {
  /* Tablet */
}
@media (min-width: 1024px) {
  /* Desktop */
}
```

۲. منوی همبرگری:

```javascript
// Toggle menu with smooth animation
menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});
```

۳. کارت‌های تعاملی:

```css
.service-card {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.service-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}
```

## 👨‍💻 توسعه‌دهنده

حامد اختری‌فر - Frontend Developer

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Hamed-Akhtari)

<div align="center"> ⭐ اگر این پروژه را دوست داشتید، ستاره‌ای به آن بدهید! ⭐ </div>
