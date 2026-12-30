/** T14-5 القسم 11: بيانات منظمة جوه سكريبت واحد في الصفحة. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      // البيانات بتتولد من ملفاتنا، مش من كلام الزائر.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
      type="application/ld+json"
    />
  );
}
