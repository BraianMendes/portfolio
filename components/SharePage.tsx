"use client";

import type { SharePage } from "@/lib/sharing";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { ArrowUpRight, Check, Copy, Share2, Smartphone } from "lucide-react";

import styles from "./ui.module.css";

import { shareLinks } from "@/lib/sharing";

const action = `${styles.option} flex items-center gap-3 p-3 text-sm`;

function Options({ page, close }: { page: SharePage; close: () => void }) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const { title, url } = page;
  const [canShare, setCanShare] = useState(false);

  useEffect(() => {
    setCanShare(typeof navigator.share === "function");
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  async function share() {
    try {
      await navigator.share({ title, url });
      close();
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setStatus("manual");
    }
  }

  return (
    <>
      <p className="px-3 py-2 text-xs text-slate-400 line-clamp-2">{title}</p>
      <button className={action} type="button" onClick={copy}>
        {status === "copied" ? (
          <Check aria-hidden size={17} />
        ) : (
          <Copy aria-hidden size={17} />
        )}
        <span aria-live="polite">
          {status === "copied" ? "Link copied" : "Copy link"}
        </span>
      </button>
      {status === "manual" && (
        <label className="px-3 py-2 text-xs" role="status">
          Copy the link manually
          <input
            readOnly
            className={`${styles.control} mt-1 w-full p-2`}
            value={url}
            onFocus={(event) => event.currentTarget.select()}
          />
        </label>
      )}
      {shareLinks(page).map(({ name, href }) => (
        <a
          key={name}
          className={action}
          href={href}
          rel="noopener noreferrer"
          target="_blank"
          onClick={() => close()}
        >
          {name}
          <ArrowUpRight
            aria-hidden
            className="ml-auto text-blue-300"
            size={15}
          />
        </a>
      ))}
      {canShare && (
        <button className={action} type="button" onClick={share}>
          <Smartphone aria-hidden size={17} />
          More options
        </button>
      )}
    </>
  );
}

export function ShareButton({ pages }: { pages: SharePage[] }) {
  const pathname = usePathname();
  const page = pages.find(({ path }) => path === pathname);

  if (!page) return null;

  return (
    <Popover key={pathname} className="flex">
      <PopoverButton
        aria-label="Share this page"
        className={`${styles.icon} inline-flex size-11 items-center justify-center`}
        title="Share this page"
      >
        <Share2 aria-hidden size={18} strokeWidth={1.8} />
      </PopoverButton>
      <PopoverPanel
        anchor={{ to: "bottom end", gap: 8, padding: 12 }}
        aria-label="Share this page"
        className={`${styles.panel} z-[60] flex w-60 flex-col overflow-y-auto p-2 text-white`}
      >
        {({ close }) => <Options close={close} page={page} />}
      </PopoverPanel>
    </Popover>
  );
}
