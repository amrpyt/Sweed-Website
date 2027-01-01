/**
 * خلفية أول الصفحة مكتوبة في CSS، فالمتصفح بيعرفها متأخر. السطرين دول بيخلوه يحمل نسخة
 * الموبايل أو الكمبيوتر من أول لحظة. نفس الملفات اللي في --hero في CSS الصفحة.
 */
export const HeroBackground = ({ name }: { name: string }) =>
  [
    ["(max-width: 440px)", `${name}-m`],
    ["(min-width: 440.1px)", name],
  ].map(([media, file]) => (
    <link
      key={file}
      rel="preload"
      as="image"
      href={`/approved/images/${file}.avif`}
      media={media}
      type="image/avif"
      fetchPriority="high"
    />
  ));
