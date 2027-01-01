import { launched } from "@content/approval";
import { company } from "@content/company";
import { shell } from "@content/shell";

/** حسابات سويد. الحساب اللي لسه مالوش لينك بيطلع رسالة في المراجعة، وبيختفي عن الجمهور. */
export function SocialLinks({ className }: { className: string }) {
  const links = company.social.filter((item) => item.href || !launched());
  return (
    <div className={`soc ${className}`} aria-label={shell.social.groupLabel}>
      {links.map((item) => (
        <a
          key={item.icon}
          href={item.href || "#social"}
          target={item.href ? "_blank" : undefined}
          rel={item.href ? "noreferrer" : undefined}
          aria-label={`${shell.social.on} ${item.name}`}
          title={item.name}
        >
          <i className={`fab ${item.icon}`} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}
