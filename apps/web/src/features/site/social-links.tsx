import { company } from "@content/company";
import { shell } from "@content/shell";

/** حسابات سويد. الحساب اللي لسه مالوش لينك بيطلع رسالة لحد ما يتضاف. */
export function SocialLinks({ className }: { className: string }) {
  return (
    <div className={`soc ${className}`} aria-label={shell.social.groupLabel}>
      {company.social.map((item) => (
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
