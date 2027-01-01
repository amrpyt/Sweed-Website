# مكونات الشكل

قواعد الشكل نفسها في [DESIGN.md](../../DESIGN.md). الملف ده بيقول كل جزء مكانه فين في الكود. كل المسارات تحت `apps/web/src/features/site`.

| الجزء | المكان |
|---|---|
| قالب الصفحة | `shell/site-document.tsx` و`shell/site-frame.tsx` |
| الهيدر والمنيو والفوتر | `shell/site-header.tsx` و`shell/site-footer.tsx` |
| الصورة | `pic.tsx` |
| صورة جوه رسم SVG | `drawnPhoto` في `photo.ts` |
| الزرار بحركته | `action-parts.tsx` |
| الأيقونات والرسومات المشتركة | `art.tsx` |
| أجزاء صفحات الخدمات المشتركة | `pages/service` |
| صفحة ورق زي الخصوصية والغلط | `pages/paper` و`pages/state` |
| صفحة كل رابط | `pages` واسم الصفحة. كل سكشن في ملف لوحده |
| السلوك والحركة | `behaviors` |
| العناوين والوصف والمشاركة | `seo.ts` و`share-image.ts` |
| البيانات المنظمة لجوجل | `structured-data.tsx` |

## تضيف سكشن أو صفحة

1. الإضافة للزائر محتاجة كلمة صاحب المشروع الأول.
2. الكلام والصور في `apps/web/content`، مش جوه المكون.
3. السكشن في ملف لوحده جوه فولدر صفحته، وبياخد كلامه في `c`.
4. استخدم كلاسات الصفحة المعتمدة الموجودة. أي CSS جديد بيتحط برة `styles/approved`.
5. الصفحة الجديدة محتاجة سطر في `content/seo.ts` وصورة مشاركة.
6. شغل `bun run check` و`bun run smoke`.
