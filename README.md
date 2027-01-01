# موقع سويد

موقع سويد للإستشارات وتأسيس البراندات، ولوحة الإدارة بتاعته. Next.js وReact في `apps/web`، وقاعدة Convex في `apps/web/convex`، والنشر على Vercel.

الفرع الحالي `approved/t14-6`. فيه الـ 21 صفحة المعتمدين، وما اتدمجش على `main` لحد كلمة صاحب المشروع.

## تشغيل المشروع من الصفر

محتاج Bun 1.4.5 أو أحدث، وNode 22.

```bash
bun install --frozen-lockfile
```

```bash
cp .env.example apps/web/.env.local
```

```bash
bun run dev
```

الموقع بيفتح على `http://localhost:3000` من غير أي حساب أو مفتاح. من غير قاعدة: الصفحات شغالة من الملفات، والفورم بيقول إن الطلب ما وصلش ومعاه زرار واتساب، و`/admin` مقفولة. خطوات توصيل القاعدة والإيميل وباقي الخدمات في [docs/INTEGRATIONS.md](docs/INTEGRATIONS.md).

## خريطة المجلدات

| المجلد | اللي فيه |
|---|---|
| `apps/web/content` | كل كلام وصورة ورقم ولينك ظاهر للزائر |
| `apps/web/src/app` | الروابط. كل نوع صفحة ليه قالب لوحده عشان CSS بتاعه يتحمل معاه بس |
| `apps/web/src/features/site` | الهيدر والفوتر والصفحات والحركة |
| `apps/web/src/features/requests` | فورم الحجز وطلب العرض وحفظهم |
| `apps/web/src/features/admin` | الدخول ولوحة الإدارة وشاشة التعديل |
| `apps/web/src/features/ask-sweed` | اسأل سويد |
| `apps/web/src/features/whatsapp` و`crm` و`analytics` | محرك الواتساب، والسي ار ام، والقياس |
| `apps/web/src/styles/approved` | CSS الصفحات المعتمدة، منقول زي ما هو |
| `apps/web/convex` | القاعدة: الطلبات، والمحتوى، والدخول، والطابور، والنسخ الاحتياطي |
| `apps/web/tests` | اختبارات المتصفح |
| `references/approved-t14-6` | الصفحات المعتمدة الأصلية، مرجع المقارنة |
| `scripts/t14-6` | أدوات المقارنة والسرعة والتباين وصور المشاركة والأيقونات |
| `packages/brand` | اسم الشركة للكود |

الأجزاء دي قديمة ومش جزء من الموقع المنشور: `apps/web-v2` و`apps/capture-studio` و`packages/capture-core` و`.archive` و`openspec` و`docs/T14-5.md` وتقارير المراحل القديمة.

## الأوامر

| الأمر | بيعمل إيه |
|---|---|
| `bun run check` | المسافات، والأنواع، وقواعد الكود، واختبارات الوحدة والقاعدة. لازم ينجح قبل أي رفع |
| `bun run build` | بيراجع المحتوى وبعدها بيبني |
| `bun run smoke` | الصفحات والفورمين وسهولة الاستخدام والمقاسات في متصفح |
| `bun run smoke:admin` | الطلبات والدخول واللوحة والتعديل في متصفح. محتاج بناء قبله |
| `bun run smoke:browsers` | نفس رحلات الزائر على سفاري وآيفون وفايرفوكس |
| `bun run links` | كل لينك في الموقع بيفتح |
| `bun run speed http://localhost:3000` | سرعة كل صفحة على موبايل متوسط |
| `bun run temporary` | الأجزاء اللي لسه بصور أو كلام مؤقت |
| `node scripts/t14-6/compare.mjs --base http://localhost:3000 --out مجلد` | مقارنة الصفحات بالمعتمد |

كلهم ما عدا آخر اتنين بيشتغلوا على GitHub مع كل رفع.

## باقي الملفات

| عايز | افتح |
|---|---|
| تعدل كلمة أو صورة | [docs/EDIT-GUIDE.md](docs/EDIT-GUIDE.md) |
| توصل خدمة | [docs/INTEGRATIONS.md](docs/INTEGRATIONS.md) |
| تحل عطل أو ترجع نسخة | [docs/RUNBOOK.md](docs/RUNBOOK.md) |
| تجهز للنشر العلني | [docs/LAUNCH.md](docs/LAUNCH.md) |
| تعرف اللي اتعمل ونتايج الفحص | [docs/T14-6/PROGRESS.md](docs/T14-6/PROGRESS.md) و[REPORT.md](docs/T14-6/REPORT.md) |
| قواعد الشكل | [DESIGN.md](DESIGN.md) |
| قواعد الشغل على الكود | [AGENTS.md](AGENTS.md) |
