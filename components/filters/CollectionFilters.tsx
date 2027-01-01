import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import { useRef } from "react";
import { Check, Search, X } from "lucide-react";

import styles from "@/components/ui.module.css";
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
  const search = useRef<HTMLInputElement>(null);

  return (
    <div
      className={`${styles.filterShelf} -mx-3 mt-5 p-3 sm:mx-0 sm:mt-7 sm:p-4`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <div
          className={`${styles.control} ${styles.search} flex h-11 w-full items-center gap-2 pl-3 pr-1 sm:h-10 sm:max-w-xs max-[374px]:gap-1.5 max-[374px]:pl-2`}
        >
          <Search aria-hidden className="shrink-0 text-blue-300" size={16} />
          <input
            ref={search}
            aria-label={placeholder}
            className="h-full min-w-0 flex-1 truncate bg-transparent text-base text-slate-100 outline-none placeholder:text-sm max-[374px]:placeholder:text-xs placeholder:text-slate-400 sm:text-sm"
            placeholder={placeholder}
            value={query}
            onChange={(event) => onSearch(event.target.value)}
          />
          {query && (
            <button
              aria-label="Clear search"
              className={`${styles.icon} size-9 shrink-0`}
              type="button"
              onClick={() => {
                onSearch("");
                search.current?.focus();
              }}
            >
              <X aria-hidden size={16} />
            </button>
          )}
        </div>
        {children}
      </div>

      <div
        aria-label={label}
        className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-slate-300/10 pt-3 sm:gap-2"
        role="group"
      >
        <span className="mr-1 text-[11px] font-semibold uppercase tracking-widest text-slate-400 max-sm:w-full max-sm:mb-1">
          {label}
        </span>
        {filters.map(({ name, icon: Icon }) => {
          const active = selected.includes(name);
          const Indicator = active ? Check : Icon;

          return (
            <button
              key={name}
              aria-pressed={active}
              className={`${styles.control} ${styles.chip} inline-flex min-h-10 sm:min-h-9 items-center gap-1.5 px-2.5 py-1 text-sm font-medium`}
              title={`${getUILabel("filterBy")} ${name}`}
              type="button"
              onClick={() => onToggle(name)}
            >
              <Indicator aria-hidden size={15} />
              {name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
