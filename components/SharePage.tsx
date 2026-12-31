"use client";

import type { SharePage } from "@/lib/sharing";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { ArrowUpRight, Check, Copy, Share2, Smartphone } from "lucide-react";

import { shareLinks } from "@/lib/sharing";

const action =
  "flex items-center gap-3 rounded-lg py-3 px-3 text-sm hover:bg-default-100 focus-visible:outline-primary";

function Options({ page, close }: { page: SharePage; close: () => void }) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const { title, url } = page;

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
      <p className="px-3 py-2 text-xs text-default-500 line-clamp-2">{title}</p>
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
            className="mt-1 w-full rounded bg-default-100 p-2"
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
            className="ml-auto text-default-400"
            size={15}
          />
        </a>
      ))}
      {typeof navigator.share === "function" && (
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
        className="inline-flex size-9 items-center justify-center rounded-full text-default-500 hover:bg-default-100 hover:text-primary focus-visible:outline-primary focus-visible:outline-2 focus-visible:outline-offset-1 data-[open]:text-primary"
        title="Share this page"
      >
        <Share2 aria-hidden size={18} strokeWidth={1.8} />
      </PopoverButton>
      <PopoverPanel
        anchor={{ to: "bottom end", gap: 8, padding: 12 }}
        aria-label="Share this page"
        className="z-[60] flex w-60 flex-col overflow-y-auto rounded-2xl border border-divider bg-content1 p-2 text-foreground shadow-xl"
      >
        {({ close }) => <Options close={close} page={page} />}
      </PopoverPanel>
    </Popover>
  );
}
