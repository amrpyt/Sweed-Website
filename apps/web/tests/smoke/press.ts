import type { Locator } from "@playwright/test";

/**
 * ضغطة زي الزائر: العنصر يظهر، والصفحة تخلص زحلقة، وبعدها يضغط. من غير الانتظار، الضغطة
 * على محرك بطيء بتنزل في مكان والصفحة بتتحرك من تحتها، فما تتحسبش.
 */
export async function press(target: Locator) {
  await target.scrollIntoViewIfNeeded();
  await target.evaluate(
    () =>
      new Promise<void>((done) => {
        let last = -1;
        let still = 0;
        const check = () => {
          still = scrollY === last ? still + 1 : 0;
          last = scrollY;
          if (still >= 3) done();
          else setTimeout(check, 100);
        };
        check();
      }),
  );
  await target.click();
}
