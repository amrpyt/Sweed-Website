import { gallery } from "@content/pages/gallery";
import { ShellBehaviors } from "@/features/site/pages/paper/behaviors";
import { AllSection } from "@/features/site/pages/service/all";
import { PlainHero } from "@/features/site/pages/service/plain-hero";
import { PlainTop } from "@/features/site/pages/service/title";

export function GalleryPage() {
  return (
    <main className="sweed-reference-page" id="main-content" tabIndex={-1}>
      <PlainHero image={gallery.image}>
        <PlainTop
          {...gallery}
          links={[
            { href: "/contact?source=gallery", label: gallery.book },
            { href: "/portfolio", label: gallery.projects },
          ]}
        />
      </PlainHero>
      <AllSection c={gallery.kinds} />
      <ShellBehaviors />
    </main>
  );
}
