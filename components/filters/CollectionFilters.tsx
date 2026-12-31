import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import { Check, Search } from "lucide-react";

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
  return (
    <div className="mt-5 flex flex-col gap-3 sm:mt-7 sm:gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <label
          className={`${styles.control} flex h-10 w-full items-center gap-2 px-3 focus-within:ring-1 focus-within:ring-[#429fff] sm:max-w-xs max-[374px]:gap-1.5 max-[374px]:px-2`}
        >
          <Search aria-hidden className="shrink-0 text-blue-300" size={16} />
          <input
            aria-label={placeholder}
            className="h-full min-w-0 flex-1 truncate bg-transparent text-base text-slate-100 outline-none placeholder:text-sm max-[374px]:placeholder:text-xs placeholder:text-slate-400 sm:text-sm"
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
        <span className="mr-1 text-sm font-medium text-slate-300">{label}</span>
        {filters.map(({ name, icon: Icon }) => {
          const active = selected.includes(name);
          const Indicator = active ? Check : Icon;

          return (
            <button
              key={name}
              aria-pressed={active}
              className={`${styles.control} inline-flex min-h-9 items-center gap-1.5 px-2.5 py-1 text-sm font-medium`}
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
