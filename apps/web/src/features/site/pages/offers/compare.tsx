import type { OffersContent } from "@content/pages/offers";
import { CheckIcon, CloseIcon2 } from "@/features/site/art";

export function CompareSection({ c }: { c: OffersContent["compare"] }) {
  return (
    <dialog className="cmp" id="cmp" aria-label={c.ariaLabel}>
      <header>
        <h3>{c.title}</h3>
        <button type="button" aria-label={c.ariaLabel2}>
          <CloseIcon2 width="22" height="22" />
        </button>
      </header>
      <table>
        <tbody>
          <tr>
            {c.heads.map((head) => (
              <th key={head}>{head || null}</th>
            ))}
          </tr>
          {c.rows.map((row) => (
            <tr key={row.label}>
              <td>{row.label}</td>
              {[0, 1, 2].map((level) =>
                level < row.from ? (
                  <td key={level} className="n">
                    <span />
                    <em>{c.no}</em>
                  </td>
                ) : (
                  <td key={level} className="y">
                    <span>
                      <CheckIcon width="18" height="18" />
                    </span>
                    <em>{c.yes}</em>
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </dialog>
  );
}
