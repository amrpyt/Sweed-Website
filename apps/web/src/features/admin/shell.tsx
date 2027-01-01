import type { ReactNode } from "react";
import { SignOut } from "./auth-forms";
import { roles } from "./labels";
import type { Role } from "./session";

const links: { href: string; label: string; roles: Role[] }[] = [
  { href: "/admin", label: "الرئيسية", roles: ["owner"] },
  { href: "/admin/requests", label: "الطلبات", roles: ["owner", "requests"] },
  { href: "/admin/stats", label: "الإحصائيات", roles: ["owner", "requests"] },
  { href: "/admin/whatsapp", label: "واتساب", roles: ["owner", "requests"] },
  { href: "/admin/content", label: "المحتوى", roles: ["owner", "editor"] },
  { href: "/admin/staff", label: "الموظفين", roles: ["owner"] },
  { href: "/admin/log", label: "سجل العمليات", roles: ["owner"] },
];

export function AdminShell(props: {
  person: { name: string; role: Role };
  active: string;
  title: string;
  children: ReactNode;
}) {
  const { person } = props;
  return (
    <>
      <header className="ad-top">
        <strong>سويد</strong>
        <nav aria-label="لوحة الإدارة">
          {links
            .filter((link) => link.roles.includes(person.role))
            .map((link) => (
              <a key={link.href} href={link.href} aria-current={link.href === props.active ? "page" : undefined}>
                {link.label}
              </a>
            ))}
        </nav>
        <div className="ad-person">
          <span>
            {person.name}، {roles[person.role]}
          </span>
          <SignOut />
        </div>
      </header>
      <main className="ad-main">
        <h1>{props.title}</h1>
        {props.children}
      </main>
    </>
  );
}

/** صفحات قبل الدخول. */
export const AdminDoor = (props: { title: string; note?: string; children: ReactNode }) => (
  <main className="ad-door">
    <strong>سويد</strong>
    <h1>{props.title}</h1>
    {props.note ? <p>{props.note}</p> : null}
    {props.children}
  </main>
);
