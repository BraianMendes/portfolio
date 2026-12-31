"use client";

import { Fragment } from "react";
import { Popover, Transition } from "@headlessui/react";

import styles from "@/components/ui.module.css";
import { ChevronDown, Check } from "@/components/icons";

type MultiSelectPopoverProps<T extends string | number> = {
  label: string;
  items: T[];
  selected: T[];
  setSelected: (val: T[]) => void;
  allLabel?: string;
};

export function MultiSelectPopover<T extends string | number>({
  label,
  items,
  selected,
  setSelected,
  allLabel = "All",
}: MultiSelectPopoverProps<T>) {
  function toggleItem(item: T) {
    setSelected(
      selected.includes(item)
        ? selected.filter((i) => i !== item)
        : [...selected, item],
    );
  }
  function clearAll() {
    setSelected([]);
  }

  return (
    <Popover className="relative">
      {({ open }) => (
        <>
          <Popover.Button
            className={`${styles.control} inline-flex h-10 items-center gap-1.5 px-3 text-sm font-medium ${open || selected.length ? styles.selected : ""}`}
          >
            {selected.length ? `${label}: ${selected.length}` : label}
            <ChevronDown
              aria-hidden
              className={`w-4 h-4 motion-safe:transition-transform ${open ? "rotate-180" : ""}`}
            />
          </Popover.Button>
          <Transition
            as={Fragment}
            enter="motion-safe:transition motion-safe:duration-150 ease-out"
            enterFrom="opacity-0 motion-safe:scale-95 motion-safe:-translate-y-2"
            enterTo="opacity-100 scale-100 translate-y-0"
            leave="motion-safe:transition motion-safe:duration-100 ease-in"
            leaveFrom="opacity-100 scale-100 translate-y-0"
            leaveTo="opacity-0 motion-safe:scale-95 motion-safe:-translate-y-2"
          >
            <Popover.Panel
              anchor={{ to: "bottom start", gap: 6, padding: 12 }}
              className={`${styles.panel} z-50 w-56 max-w-[calc(100vw-1.5rem)] overflow-auto text-sm`}
            >
              {/* Let the anchored panel shrink to the viewport without resizing its list. */}
              <div className="flex max-h-72 flex-col overflow-y-auto p-1.5">
                <button
                  className={`${styles.option} shrink-0 text-left px-2.5 py-2.5 ${!selected.length ? styles.selected : ""}`}
                  type="button"
                  onClick={clearAll}
                >
                  {allLabel}
                </button>
                <div className="shrink-0 h-px bg-slate-300/15 my-1" />
                {items.map((item) => (
                  <label
                    key={String(item)}
                    className={`${styles.option} flex items-center gap-2 px-2.5 py-2.5 cursor-pointer ${selected.includes(item) ? styles.selected : ""}`}
                  >
                    <input
                      checked={selected.includes(item)}
                      className="mr-1 size-4 shrink-0 rounded accent-primary-500"
                      type="checkbox"
                      onChange={() => toggleItem(item)}
                    />
                    {String(item)}
                    {selected.includes(item) && (
                      <Check
                        aria-hidden
                        className="w-4 h-4 shrink-0 text-blue-300 ml-auto"
                      />
                    )}
                  </label>
                ))}
              </div>
            </Popover.Panel>
          </Transition>
        </>
      )}
    </Popover>
  );
}

export default MultiSelectPopover;
