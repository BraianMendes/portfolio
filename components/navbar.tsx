"use client";

import type { SharePage } from "@/lib/sharing";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import NextLink from "next/link";

import styles from "@/components/ui.module.css";
import { ShareButton } from "@/components/SharePage";
import { Github } from "@/components/icons";
import { siteConfig } from "@/config";

const { navItems } = siteConfig;

function currentPage(pathname: string, href: string) {
  if (pathname === href) return "page";
  if (href !== "/" && pathname.startsWith(href + "/")) return "location";
}

function MobileNavigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const ToggleIcon = open ? X : Menu;

  function close() {
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;

    // A mobile browser may resize while opening the menu. Only dismiss at lg.
    const desktop = window.matchMedia("(min-width: 1024px)");

    function dismissOutside(event: Event) {
      if (
        event.target instanceof Node &&
        !container.current?.contains(event.target)
      ) {
        close();
      }
    }
    function dismissOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        close();
        trigger.current?.focus({ preventScroll: true });
      }
    }

    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", dismissOutside, true);
    document.addEventListener("focusin", dismissOutside);
    document.addEventListener("keydown", dismissOnEscape);

    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", dismissOutside, true);
      document.removeEventListener("focusin", dismissOutside);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [open]);

  return (
    <div ref={container} className="flex lg:hidden">
      <button
        ref={trigger}
        aria-controls={panelId}
        aria-expanded={open}
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className={`${styles.icon} ${styles.menuToggle} inline-flex size-11 touch-manipulation items-center justify-center`}
        type="button"
        onClick={() => setOpen((value) => !value)}
      >
        <ToggleIcon
          aria-hidden
          className="pointer-events-none"
          size={21}
          strokeWidth={1.8}
        />
      </button>
      <ul className={styles.mobileMenu} hidden={!open} id={panelId}>
        {navItems.map((item) => (
          <li key={item.href}>
            <NextLink
              aria-current={currentPage(pathname, item.href)}
              className={`${styles.option} flex min-h-12 items-center justify-between px-4 font-medium`}
              href={item.href}
              onClick={close}
            >
              {item.label}
            </NextLink>
          </li>
        ))}
        <li className="mt-2 border-t border-slate-300/10 pt-3 md:hidden">
          <a
            className={`${styles.action} w-full`}
            href={siteConfig.links.whatsapp}
            rel="noopener noreferrer"
            target="_blank"
            onClick={close}
          >
            Contact Me
          </a>
        </li>
      </ul>
    </div>
  );
}

export const Navbar = ({ pages }: { pages: SharePage[] }) => {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main navigation"
      className="sticky top-0 z-40 shrink-0 border-b border-slate-300/10 bg-black/85 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-12 max-w-[1280px] items-center gap-2 px-2 sm:gap-4 sm:px-6">
        <NextLink
          aria-label={`${siteConfig.author} — Home`}
          className="flex items-center gap-2 whitespace-nowrap"
          href="/"
        >
          <Image unoptimized alt="" height={30} src="/icon.svg" width={30} />
          <span className="text-sm font-semibold tracking-tight max-[320px]:hidden max-[374px]:text-xs">
            {siteConfig.author}
          </span>
        </NextLink>

        <ul className="ml-6 hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <NextLink
                aria-current={currentPage(pathname, item.href)}
                className={styles.navLink}
                href={item.href}
              >
                {item.label}
              </NextLink>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex shrink-0 items-center sm:gap-2">
          {pathname !== "/" && (
            <a
              aria-label="GitHub"
              className={`${styles.icon} inline-flex size-11 items-center justify-center`}
              href={siteConfig.links.github}
              rel="noopener noreferrer"
              target="_blank"
            >
              <Github aria-hidden size={20} />
            </a>
          )}
          <ShareButton pages={pages} />
          <a
            className={`${styles.control} hidden min-h-9 items-center gap-1.5 px-3 text-sm font-medium md:inline-flex`}
            href={siteConfig.links.whatsapp}
            rel="noopener noreferrer"
            target="_blank"
          >
            Contact Me
          </a>
          <MobileNavigation key={pathname} />
        </div>
      </div>
    </nav>
  );
};
