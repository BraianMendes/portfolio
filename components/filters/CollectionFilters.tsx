import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import { Check, Search } from "lucide-react";
import clsx from "clsx";

import { getUILabel } from "@/config";

type Props = {
  placeholder: string;
  query: string;
  onSearch: (value: string) => void;
  children: ReactNode;
  label: string;
  filters: { name: string; icon: LucideIcon }[];
  selected: string[];
  onToggle: (name: string) => void;
};

export function CollectionFilters({
  placeholder,
  query,
  onSearch,
  children,
  label,
  filters,
  selected,
  onToggle,
}: Props) {
  return (
    <div className="mt-5 flex flex-col gap-3 sm:mt-7 sm:gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <label className="flex h-10 w-full items-center gap-2 rounded-xl border border-neutral-700 bg-neutral-900 px-3 text-neutral-400 focus-within:border-primary-400 focus-within:ring-1 focus-within:ring-primary-400 sm:max-w-xs">
          <Search aria-hidden className="shrink-0" size={16} />
          <input
            aria-label={placeholder}
            className="h-full min-w-0 flex-1 bg-transparent text-base text-neutral-100 outline-none placeholder:text-sm placeholder:text-neutral-400 sm:text-sm"
            placeholder={placeholder}
            value={query}
            onChange={(event) => onSearch(event.target.value)}
          />
        </label>
        {children}
      </div>

      <div
        aria-label={label}
        className="flex flex-wrap items-center gap-1.5 sm:gap-2"
        role="group"
      >
        <span className="mr-1 text-sm font-medium text-neutral-300">
          {label}
        </span>
        {filters.map(({ name, icon: Icon }) => {
          const active = selected.includes(name);
          const Indicator = active ? Check : Icon;

          return (
            <button
              key={name}
              aria-pressed={active}
              className={clsx(
                "inline-flex min-h-9 items-center gap-1.5 rounded-lg border px-2.5 py-1 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400",
                active
                  ? "border-blue-500 bg-blue-500/15 text-blue-200"
                  : "border-neutral-700 bg-neutral-900/70 text-neutral-300 hover:border-neutral-600 hover:bg-neutral-800",
              )}
              title={`${getUILabel("filterBy")} ${name}`}
              type="button"
              onClick={() => onToggle(name)}
            >
              <Indicator aria-hidden size={16} />
              {name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
