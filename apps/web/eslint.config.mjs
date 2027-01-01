import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTypeScript,
  {
    /*
     * التنقل بين صفحات الموقع المعتمدة تحميل كامل عن قصد: كل صفحة ليها ملفات CSS لوحدها،
     * ولو التنقل حصل جوه نفس المستند هتفضل تنسيقات الصفحة القديمة محملة وتخرب شكل الجديدة.
     */
    files: ["src/features/{site,admin}/**/*.{ts,tsx}"],
    rules: {
      "@next/next/no-html-link-for-pages": "off",
      "@next/next/no-head-element": "off",
      "@next/next/no-location-assign-relative-destination": "off",
    },
  },
  globalIgnores([
    "convex/_generated/**",".next/**", "dist/**", "node_modules/**", "site/**"]),
]);

export default eslintConfig;
