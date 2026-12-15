# موقع الشيماء وأمين

لاندنج بيج React (Vite)، فرونت بس من غير باك إند. الموقع حي على https://alshaimaa-amin.vercel.app

فيه:
- واجهة بالأسامي والتاريخ وعداد، وزرار **افتح الدعوة** بيودّي على الدعوة في بهجة (الدعوة وتأكيد الحضور فاضلين على بهجة).
- **صور وفيديوهات المعازيم** من فولدر Google Drive. بتتحدّث لوحدها كل دقيقة، والملفات فاضلة على الدرايف ومش بتاخد أي مساحة من الموقع.
- **فيلم الفرح** والبث المباشر من يوتيوب.

المشروع منفصل تمامًا عن ريبو بهجة.

## تعديل المحتوى

كل حاجة في ملف واحد: `src/data.js`. عدّله واعمل `git push`، وVercel بيرفع لوحده في أقل من دقيقة.

### فولدر الدرايف (صور وفيديوهات المعازيم)

1. اعمل فولدر على Google Drive، وShare ← General access ← **Anyone with the link**:
   - **Viewer** لو انتوا بس اللي هترفعوا.
   - **Editor** لو المعازيم هيرفعوا بنفسهم من لينك الفولدر.
2. انسخ الـID من لينك الفولدر (الجزء اللي بعد `/folders/`) وحطه في `drive.folderId`.
3. **مفتاح API** (عشان المعرض يبقى بالشكل الأنيق):
   - ادخل https://console.cloud.google.com ← اعمل Project.
   - APIs & Services ← Library ← فعّل **Google Drive API**.
   - Credentials ← Create credentials ← **API key**.
   - اقفل المفتاح: Application restrictions ← Websites ← ضيف `https://alshaimaa-amin.vercel.app/*` (وأي دومين تاني)، وAPI restrictions ← Google Drive API بس.
   - حط المفتاح في `drive.apiKey`.
   - من غير مفتاح: الموقع بيعرض عرض جوجل الجاهز للفولدر (شغال بس أبسط).
4. لو عندكم لينك رفع تاني (Google Form مثلًا) حطه في `drive.uploadUrl`.

### فيلم الفرح والبث

- `film.url`: لينك يوتيوب لفيلم الفرح.
- `live.url`: لينك YouTube Live يوم الفرح.
- `videos`: فيديوهات زيادة (اختياري).

## التشغيل محليًا

```
npm install
npm run dev
```

## الدومين

Vercel ← المشروع ← Settings ← Domains ← Add، وفي DNS شركة الدومين:
- الدومين الأساسي: سجل `A` على `76.76.21.21`
- `www`: سجل `CNAME` على `cname.vercel-dns.com`

لو اتضاف دومين جديد، ضيفه كمان في قيود مفتاح الـAPI.
