import Link from "next/link";
import { labels, profile, site } from "@/config/portfolio";
import { headerSections, sectionLabel } from "@/lib/portfolio";
import CommandPalette from "./command-palette";
import { ModeToggle } from "./shared/mode-toggle";

export default function Header({ detail = false }: { detail?: boolean }) {
  return (
    <header>
      <Link className="mark" href={detail ? "/" : "#top"} aria-label={profile.name + " " + labels.home}>
        {profile.initials}<span>.</span>
      </Link>
      <nav aria-label="Main">
        {headerSections.map(id => (
          <Link key={id} href={detail ? `/#${id}` : `#${id}`}>{sectionLabel(id)}</Link>
        ))}
        <div className="controls">
          {site.commandPalette && <CommandPalette detail={detail} />}
          <ModeToggle />
        </div>
      </nav>
    </header>
  );
}
