# موقع الشيماء وأمين

لاندنج بيج React (Vite)، فرونت بس من غير باك إند. الدعوة التفاعلية نفسها (وتأكيد الحضور ولينك كل ضيف) فاضلة على بهجة:
https://www.bahja-invitations.com/i/shaimaa-amin/

المشروع ده منفصل تمامًا عن ريبو بهجة.

## تعديل المحتوى

كل المحتوى في ملف واحد: `src/data.js`.

- **ألبوم الصور:** حط الصور في `public/album/` (ويفضّل webp بعرض حوالي 1600px)، واكتب كل صورة في `album`:
  ```js
  export const album = [
    { src: '/album/01.webp', caption: 'دخلة العروسين' },
    { src: '/album/02.webp' },
  ];
  ```
- **الفيديوهات:** لينك يوتيوب في `videos`. الفيديو مش بيتحمّل غير لما الضيف يدوس تشغيل.
- **البث المباشر:** لينك YouTube Live في `live.url`. لو فاضي بيظهر «على الهواء يوم الفرح».
- **Google Drive:** لينك الفولدر في `drive.uploadUrl` (رفع) و`drive.viewUrl` (مشاهدة). لو فاضيين الزراير مش بتظهر.
- **لينك الخريطة:** `site.mapUrl`.

## التشغيل محليًا

```
npm install
npm run dev
```

## الرفع على Vercel

1. اعمل ريبو جديد على GitHub للفولدر ده بس، وارفعه (`git push`).
2. على vercel.com: Add New → Project → اختار الريبو. Vercel بيعرف إنه Vite لوحده (Build: `npm run build`، Output: `dist`).
3. بعد الرفع: Settings → Domains → ضيف الدومين اللي اشتريته، واعمل في الـDNS عند شركة الدومين اللي Vercel بيقول عليه:
   - الدومين الأساسي: سجل `A` على `76.76.21.21`
   - `www`: سجل `CNAME` على `cname.vercel-dns.com`
4. أي تعديل بعد كده: عدّل `src/data.js` واعمل push، وVercel بيرفع لوحده.

أو من غير GitHub: `npm i -g vercel` وبعدين `vercel --prod` من جوه الفولدر.

صورة المشاركة على واتساب جاية من بهجة بلينك كامل (في `index.html`)، فبتشتغل أيًا كان الدومين.
