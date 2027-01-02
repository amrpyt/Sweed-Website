import { someOf } from "@content/cues";

/** تحت القايمة المختصرة على طول، بنفس الجملة ونفس المكان في الموقع كله. */
export function SomeOf() {
  return <p className="some-of">{someOf.text}</p>;
}
