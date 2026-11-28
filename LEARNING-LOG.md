# پروژه لیست کاربران (Users Table) + قابلیت جستجو

## 🎯 توضیح کوتاه
یک اپلیکیشن که با کلیک روی دکمه، اطلاعات کاربران را از یک API دریافت کرده، در قالب جدول نمایش می‌دهد و امکان جستجو و فیلتر کردن زنده (Real-time) بر اساس نام کاربر را فراهم می‌کند.

## 🔗 نکات عمومی استفاده شده (لینک به دانش‌نامه)

### CSS
- [وسط چین کردن دکمه (Margin Auto)](../notes/css/button-center.md)
- [حالت غیرفعال دکمه (cursor: not-allowed)](../notes/css/cursor.md)
- [پنهان کردن عناصر (display: none)](../notes/css/display-none.md)
- [یکی کردن حاشیه‌های جدول (border-collapse)](../notes/css/border-collapse.md)
- [افکت هاور روی ردیف‌های جدول (tbody tr:hover)](../notes/css/table-hover.md)
- [رنگ‌آمیزی ردیف‌های زوج و فرد (nth-child)](../notes/css/nth-child.md)

### JavaScript
- [حلقه زدن روی آرایه‌ها (forEach)](../notes/js/foreach.md)
- [فیلتر کردن آرایه‌ها (filter)](../notes/js/array-filter.md) ⬅️ **جدید**
- [تبدیل به حروف کوچک (toLowerCase)](../notes/js/tolowercase.md) ⬅️ **جدید**
- [بررسی وجود متن (includes)](../notes/js/includes.md) ⬅️ **جدید**
- [پاک کردن و اضافه کردن محتوا با innerHTML](../notes/js/innerhtml.md)
- [ساختن عنصر جدید در DOM (createElement)](../notes/js/createelement.md) ⬅️ **جدید**
- [دریافت داده از API (fetch)](../notes/js/fetch.md)
- [توابع غیرهمزمان (async/await)](../notes/js/async.md)
- [گوش دادن به تایپ کاربر (input event)](../notes/js/input-event.md) ⬅️ **جدید**

## 🧠 منطق و نکات اختصاصی پروژه

### ۱. ساختار جدول و مدیریت نمایش (UI)
- در HTML، جدول با `display: none;` مخفی است و یک `div` برای لودینگ و یک `input` برای جستجو در نظر گرفته شده است.
- در تابع `loadUsers`، ابتدا جدول مخفی و لودینگ نمایش داده می‌شود. پس از دریافت موفق داده‌ها، جدول نمایش داده شده و لودینگ مخفی می‌شود (در بلوک `finally`).

### ۲. نگه‌داری داده‌های اصلی در یک متغیر سراسری (State Management)
- یک آرایه خالی به نام `let allUsers = [];` در بالای فایل تعریف کردم.
- پس از دریافت داده‌ها از API، آن‌ها را در `allUsers` ذخیره کردم (`allUsers = users;`).
- **چرا؟** اگر داده‌ها را در متغیر سراسری ذخیره نکنیم، با هر بار جستجو، داده‌های فیلترشده قبلی جایگزین می‌شوند و امکان جستجوی مجدد روی کل داده‌ها از بین می‌رود.

### ۳. رندر کردن جدول با حلقه forEach و innerHTML
- برای هر کاربر، یک `<tr>` با `document.createElement('tr')` ساختم.
- به جای ساختن ۴ تا `td` جداگانه، از `tr.innerHTML` و Template Literal (بک‌تیک) استفاده کردم که کد را بسیار کوتاه‌تر و خواناتر می‌کند.
- در نهایت، `tr` ساخته‌شده را با `tableBody.appendChild(tr)` به جدول اضافه کردم.

### ۴. منطق جستجو و فیلتر کردن (Search & Filter)
- به `input` جستجو، رویداد `input` را متصل کردم تا با هر بار تایپ کاربر (بدون نیاز به زدن دکمه)، تابع `filterUsers` اجرا شود.
- در تابع `filterUsers`:
  - متن تایپ‌شده را با `.value.toLowerCase()` به حروف کوچک تبدیل کردم.
  - با متد `filter` روی آرایه اصلی (`allUsers`) حلقه زدم و کاربرانی را نگه داشتم که نامشان شامل متن جستجو باشد (`user.name.toLowerCase().includes(searchTerm)`).
  - ابتدا جدول را خالی (`tableBody.innerHTML = '';`) و سپس نتایج فیلترشده را دوباره رندر کردم.
📁 فایل‌های عمومی جدید (که باید به پوشه notes اضافه کنی)
۱. notes/js/array-filter.md
markdown
# عنوان نکته: فیلتر کردن آرایه‌ها (Array.filter)

## 💡 این نکته چیست؟
متد `filter` یک آرایه جدید برمی‌گرداند که فقط شامل عناصری است که شرط مشخص‌شده را پاس کرده‌اند. آرایه اصلی دست‌نخورده باقی می‌ماند.

## 💻 مثال کد
```js
const filteredUsers = allUsers.filter(user => 
  user.name.toLowerCase().includes(searchTerm)
);
⚠️ اشتباه رایج / نکته مهم
filter همیشه یک آرایه برمی‌گرداند (حتی اگر خالی باشد). اگر می‌خواهی فقط یک عنصر پیدا کنی، از find استفاده کن.

🔗 کجا استفاده کردم؟
projects/users-table