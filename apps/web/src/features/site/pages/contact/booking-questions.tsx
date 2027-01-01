import type { ContactContent } from "@content/pages/contact";
import { Icon } from "@/features/site/icon";
import type { Booking } from "./use-booking";

type Content = ContactContent["booking"];
type Props = { c: Content; booking: Booking };

const stepClass = (index: number, current: number) =>
  ["kq", index === current && "on", index < current && "past"]
    .filter(Boolean)
    .join(" ");

/** الخطوات الستة الأولى: سؤال واختيارات. */
export function ChoiceSteps({ c, booking }: Props) {
  return c.questions.map((question, i) => {
    const choice = booking.answers.choices[question.key];
    const picked = choice && question.options[choice.option];
    return (
      <fieldset
        key={question.key}
        className={stepClass(i, booking.step)}
        data-k={question.key}
        inert={i !== booking.step}
      >
        <legend tabIndex={-1}>{question.title}</legend>
        {question.note ? <p>{question.note}</p> : null}
        <div className="kq-g">
          {question.options.map((option, j) => (
            <button
              key={option.label}
              type="button"
              className={choice?.option === j ? "kq-o on" : "kq-o"}
              aria-pressed={choice?.option === j}
              onClick={() => booking.choose(question.key, j)}
            >
              <i>
                <Icon name={option.icon} />
              </i>
              <span>{option.label}</span>
            </button>
          ))}
        </div>
        {question.options.map((option) =>
          "packages" in option ? (
            <div key={option.label} className="kq-p" hidden={picked !== option}>
              <b>{c.packageTitle}</b>
              <div>
                {option.packages.map((pack, j) => (
                  <button
                    key={pack.label}
                    type="button"
                    className={choice?.pack === j ? "kq-k on" : "kq-k"}
                    onClick={() => booking.choosePackage(question.key, j)}
                  >
                    {pack.label}
                  </button>
                ))}
              </div>
            </div>
          ) : "other" in option ? (
            <label
              key={option.label}
              className="kq-t"
              hidden={picked !== option}
            >
              {c.otherLabel}
              <input
                type="text"
                maxLength={60}
                name={`${question.key}_t`}
                className={badClass(booking, `${question.key}_t`)}
                value={choice?.text ?? ""}
                onChange={(event) =>
                  booking.writeOther(question.key, event.target.value)
                }
              />
            </label>
          ) : null,
        )}
      </fieldset>
    );
  });
}

const badClass = ({ failure }: Booking, name: string) =>
  failure.field === name ? "bad" : undefined;

/** بيانات التواصل. */
export function DetailsStep({ c, booking }: Props) {
  const at = c.questions.length;
  const { n, m, a, msg } = c.details;
  const bind = (name: "n" | "m" | "a" | "msg") => ({
    name,
    value: booking.answers.details[name],
    className: badClass(booking, name),
    onChange: (
      event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => booking.writeDetail(name, event.target.value),
  });
  return (
    <fieldset
      className={stepClass(at, booking.step)}
      data-k="data"
      inert={at !== booking.step}
    >
      <legend tabIndex={-1}>{c.details.title}</legend>
      <p>{c.details.note}</p>
      <div className="kq-f">
        <label>
          {n.label}
          <input
            {...bind("n")}
            maxLength={80}
            autoComplete="name"
            placeholder={n.placeholder}
          />
        </label>
        <label>
          {m.label}
          <input
            {...bind("m")}
            maxLength={40}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            dir="ltr"
            placeholder={m.placeholder}
          />
        </label>
        <label>
          {a.label}
          <input {...bind("a")} maxLength={120} placeholder={a.placeholder} />
        </label>
        <label>
          {msg.label}
          <textarea
            {...bind("msg")}
            rows={2}
            maxLength={400}
            placeholder={msg.placeholder}
          />
        </label>
      </div>
    </fieldset>
  );
}

/** الميعاد المبدئي والموافقة. */
export function TimeStep({
  c,
  booking,
  days,
  busy,
}: Props & { days: { value: string; label: string }[]; busy: string[] }) {
  const at = c.questions.length + 1;
  const { picks, agree } = booking.answers;
  const t = c.time;
  return (
    <fieldset
      className={stepClass(at, booking.step)}
      data-k="time"
      inert={at !== booking.step}
    >
      <legend tabIndex={-1}>{t.title}</legend>
      <p>{t.note}</p>
      <b className="kq-l">{t.day}</b>
      <div className="kq-d" data-pickt="day">
        {days.map((day) => (
          <button
            key={day.value}
            type="button"
            className={picks.day?.value === day.value ? "on" : undefined}
            aria-pressed={picks.day?.value === day.value}
            onClick={() =>
              booking.pick("day", {
                value: day.value,
                letter: `${t.dayWord} ${day.label}`,
              })
            }
          >
            {day.label}
          </button>
        ))}
      </div>
      <b className="kq-l">{t.hour}</b>
      <div className="kq-d" data-pickt="hour">
        {t.hours.map((hour) => (
          <button
            key={hour.value}
            type="button"
            className={picks.hour?.value === hour.value ? "on" : undefined}
            aria-pressed={picks.hour?.value === hour.value}
            hidden={busy.includes(hour.value)}
            onClick={() =>
              booking.pick("hour", {
                value: hour.value,
                letter: `${t.hourWord} ${hour.label}`,
              })
            }
          >
            {hour.label}
          </button>
        ))}
      </div>
      <b className="kq-l">{t.place}</b>
      <div className="kq-d" data-pickt="place">
        {t.places.map((place) => (
          <button
            key={place.value}
            type="button"
            className={picks.place?.value === place.value ? "on" : undefined}
            aria-pressed={picks.place?.value === place.value}
            onClick={() => booking.pick("place", place)}
          >
            {place.label}
          </button>
        ))}
      </div>
      <label className="kq-c">
        <input
          type="checkbox"
          name="agree"
          checked={agree}
          onChange={(event) => booking.setAgree(event.target.checked)}
        />
        <span>
          {`${t.agree} `}
          <a href="/privacy">{t.privacy}</a>
        </span>
      </label>
    </fieldset>
  );
}
