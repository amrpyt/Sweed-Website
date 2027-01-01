import type { Metadata } from "next";
import LegacyLayout from "./(legacy)/layout";
import NotFound from "./(legacy)/not-found";

export const metadata: Metadata = {
  title: "الصفحة مش موجودة، سويد",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <LegacyLayout>
      <NotFound />
    </LegacyLayout>
  );
}
