"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import { ArrowUpRight, CornerDownLeft, Moon, Search, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { experiencePage, labels, profile, projects } from "@/config/portfolio";
import { contacts, experiencePath, sectionLabel, showExperience, visibleSections } from "@/lib/portfolio";

const subscribePlatform = () => () => {};
const sections = [
  { id: "top", label: labels.home },
  ...visibleSections.map(id => ({ id, label: sectionLabel(id) })),
];
const links = [
  ...(visibleSections.includes("work") ? projects.map(project => ({ label: project.title, href: project.url })) : []),
  ...contacts,
  ...(profile.resume ? [{ label: labels.resume, href: profile.resume }] : []),
];

export default function CommandPalette({ detail = false }: { detail?: boolean }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const destination = useRef<string | null>(null);
  const shortcutLabel = useSyncExternalStore(
    subscribePlatform,
    () => /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘ K" : "Ctrl K",
    () => "Ctrl K",
  );
  const { resolvedTheme, setTheme } = useTheme();
  const dark = resolvedTheme === "dark";

  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (!event.repeat) setOpen(value => !value);
      }
    }
    document.addEventListener("keydown", shortcut);
    return () => document.removeEventListener("keydown", shortcut);
  }, []);

  function navigate(id: string) {
    destination.current = id;
    setOpen(false);
  }

  function focusDestination(event: Event) {
    const id = destination.current;
    destination.current = null;
    if (!id) return;
    if (detail) {
      event.preventDefault();
      router.push("/#" + id);
      return;
    }
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    target.tabIndex = -1;
    const hash = `#${id}`;
    if (location.hash !== hash) history.pushState(null, "", hash);
    target.focus({ preventScroll: true });
    target.scrollIntoView();
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="search-trigger" aria-label={labels.palette} aria-keyshortcuts="Control+K Meta+K" title={labels.palette + " (" + shortcutLabel + ")"}>
        <Search size={17}/><kbd>{shortcutLabel}</kbd>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="scrim"/>
        <Dialog.Content className="palette" aria-describedby={undefined} onCloseAutoFocus={focusDestination}>
          <Dialog.Title className="sr-only">{labels.palette}</Dialog.Title>
          <Command label={labels.search} loop>
            <div className="query">
              <Search size={19}/>
              <Command.Input placeholder={labels.search} />
              <Dialog.Close aria-label={labels.close}><X size={18}/></Dialog.Close>
            </div>
            <Command.List>
              <Command.Empty>{labels.noMatches}</Command.Empty>
              <Command.Group heading={labels.jump}>
                {sections.map(({ id, label }) => (
                  <Command.Item key={id} onSelect={() => navigate(id)}>
                    {label}<CornerDownLeft size={15}/>
                  </Command.Item>
                ))}
                {showExperience && !detail && (
                  <Command.Item onSelect={() => window.location.assign(experiencePath)}>
                    {experiencePage.link}<ArrowUpRight size={16}/>
                  </Command.Item>
                )}
              </Command.Group>
              <Command.Group heading={labels.links}>
                {links.map(({ label, href }) => (
                  <Command.Item key={href} onSelect={() => { setOpen(false); window.location.assign(href); }}>
                    {label}<ArrowUpRight size={16}/>
                  </Command.Item>
                ))}
              </Command.Group>
              <Command.Group heading={labels.appearance}>
                <Command.Item keywords={["theme"]} onSelect={() => { setTheme(dark ? "light" : "dark"); setOpen(false); }}>
                  {dark ? labels.light : labels.dark}
                  {dark ? <Sun size={16}/> : <Moon size={16}/>}
                </Command.Item>
              </Command.Group>
            </Command.List>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
