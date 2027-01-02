# قواعد الشغل على موقع سويد

آخر مراجعة 2027-01-01. حدث الملف لما النشر أو الفرع أو أوامر الفحص تتغير.

## قبل أي شغل

1. اقرا [docs/T14-6/PROGRESS.md](docs/T14-6/PROGRESS.md): آخر اللي اتعمل، واللي جاي، واللي محتاج موافقة صاحب المشروع.
2. الشكل والكلام المعتمدين في `references/approved-t14-6`. قواعدهم في [DESIGN.md](DESIGN.md).
3. الموقع كله في `apps/web`. ما تشتغلش في `apps/web-v2` ولا `.archive`.

## ممنوع من غير كلمة صاحب المشروع

- الدمج على `main`، والنشر للجمهور، وفتح الموقع لجوجل بـ `SITE_LAUNCHED`.
- تغيير شكل أو كلام أو صورة معتمدة، أو إضافة سكشن أو صفحة للزائر.
- الاشتراك أو الدفع أو فتح حساب أو قبول شروط باسمه.
- إرسال رسالة أو إيميل لعميل حقيقي، أو مسح بيانات عملاء.
- اختراع رقم أو رأي عميل أو نتيجة أو سعر أو موافقة.

## قواعد الكود

- Bun بس، ومن `bun.lock`. أي مكتبة جديدة تكون معروفة ومجانية وعليها تحديثات، واكتب سببها في PROGRESS.md.
- كلام الزائر وصوره في `apps/web/content` بس، مش جوه المكونات.
- متصفح الزائر ما بيكلمش القاعدة. سيرفر الموقع بس اللي بيكلمها، وكل دالة عامة في `convex` بتتأكد من مفتاح السيرفر أو من صلاحية الموظف.
- التنقل بين صفحات الزوار تحميل صفحة كاملة بوسم `<a>`، عشان كل صفحة ليها CSS لوحدها.
- أي ملف جديد في `convex` يتضاف في `convex/_generated/api.d.ts` لحد ما حساب Convex يتوصل ويتولد لوحده.
- المفاتيح في إعدادات الخدمات بس. ما تتطبعش وما تتكتبش في الكود أو السجلات أو الصور. الأسماء في `.env.example`.
- ممنوع تسكت اختبار أو تتخطاه عشان الفحص ينجح.

## الفحص قبل الرفع

```bash
bun run check
```

```bash
bun run build
```

لو غيرت في صفحة، شغل `bun run smoke` وقارنها بالمعتمد. لو غيرت في اللوحة أو القاعدة، شغل `bun run smoke:admin`.

```bash
node scripts/t14-6/compare.mjs --base http://localhost:3000 --out /tmp/compare /about
```

على جهاز من غير متصفح Playwright حط مكان كروم في `PLAYWRIGHT_CHROMIUM_PATH`.

## الرفع

- كل بند في commit لوحده باسمه. مفيش force push ومفيش مسح فروع.
- الموقع الحالي على `https://sweed-website.vercel.app` بيتنشر من `main`. كل فرع ليه لينك مراجعة لوحده.
- افتح اللينك واتأكد بنفسك. نجاح البناء لوحده مش كفاية.

<!-- convex-ai-start -->

This project uses [Convex](https://convex.dev) as its backend.

When working on Convex code, **always read
`apps/web/convex/_generated/ai/guidelines.md` first** for important guidelines on
how to correctly use Convex APIs and patterns. The file contains rules that
override what you may have learned about Convex from training data.

Convex agent skills for common tasks can be installed by running
`npx convex ai-files install`.

<!-- convex-ai-end -->
