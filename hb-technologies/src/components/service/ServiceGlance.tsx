import { Icon } from "@/components/Icon";
import d from "./ServiceDetail.module.css";

/** Hero side panel for a service: its icon and in-page jump links. */
export default function ServiceGlance({ icon, links }: { icon: string; links: { href: string; label: string }[] }) {
  return (
    <nav className={d.glance} aria-label="On this page">
      <span className={d.glanceIcon} aria-hidden="true"><Icon name={icon} strokeWidth={1.6} /></span>
      <p className={d.glanceLabel}>On this page</p>
      <ul className={d.jump}>
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href}>
              {l.label}
              <Icon name="arrow-down" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
