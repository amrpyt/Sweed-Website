/** خانة ما بيشوفهاش غير برامج السبام. لو اتملت الطلب ما بيتقبلش. */
export const HiddenField = () => (
  <span
    aria-hidden="true"
    style={{ position: "absolute", insetInlineStart: -9999, opacity: 0 }}
  >
    <input name="website" tabIndex={-1} autoComplete="off" />
  </span>
);
