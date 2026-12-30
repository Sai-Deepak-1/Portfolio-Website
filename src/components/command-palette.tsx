"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import { ArrowUpRight, CornerDownLeft, Moon, Search, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { profile, work } from "@/data/portfolio";

const subscribePlatform = () => () => {};
const sections = ["Home", "Work", "About", "Experience", "Skills", "Certifications", "Contact"];
const links = [
  ...work.map(project => ({ label: project.title, href: profile.github + "/" + project.repo })),
  { label: "LinkedIn", href: profile.linkedin },
  { label: "GitHub", href: profile.github },
];

export default function CommandPalette() {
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

  function navigate(label: string) {
    destination.current = label === "Home" ? "top" : label.toLowerCase();
    setOpen(false);
  }

  function focusDestination(event: Event) {
    const id = destination.current;
    destination.current = null;
    if (!id) return;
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
      <Dialog.Trigger className="search-trigger" aria-label="Open command palette" aria-keyshortcuts="Control+K Meta+K" title="Search (Ctrl or ⌘ + K)">
        <Search size={17}/><kbd>{shortcutLabel}</kbd>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="scrim"/>
        <Dialog.Content className="palette" aria-describedby={undefined} onCloseAutoFocus={focusDestination}>
          <Dialog.Title className="sr-only">Command palette</Dialog.Title>
          <Command label="Portfolio search" loop>
            <div className="query">
              <Search size={19}/>
              <Command.Input placeholder="Search portfolio…" />
              <Dialog.Close aria-label="Close palette"><X size={18}/></Dialog.Close>
            </div>
            <Command.List>
              <Command.Empty>No matches</Command.Empty>
              <Command.Group heading="Jump to">
                {sections.map(label => (
                  <Command.Item key={label} onSelect={() => navigate(label)}>
                    {label}<CornerDownLeft size={15}/>
                  </Command.Item>
                ))}
              </Command.Group>
              <Command.Group heading="Projects and profiles">
                {links.map(({ label, href }) => (
                  <Command.Item key={href} onSelect={() => { setOpen(false); window.location.assign(href); }}>
                    {label}<ArrowUpRight size={16}/>
                  </Command.Item>
                ))}
              </Command.Group>
              <Command.Group heading="Appearance">
                <Command.Item keywords={["theme"]} onSelect={() => { setTheme(dark ? "light" : "dark"); setOpen(false); }}>
                  Switch to {dark ? "light" : "dark"} mode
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
