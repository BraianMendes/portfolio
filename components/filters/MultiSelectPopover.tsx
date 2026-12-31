"use client";

import { Fragment } from "react";
import { Popover, Transition } from "@headlessui/react";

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
            className={`inline-flex h-10 items-center gap-1.5 rounded-xl border bg-neutral-900 px-3 text-sm font-medium hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-400 ${open || selected.length ? "border-primary-500 text-blue-300" : "border-neutral-700 text-neutral-200"}`}
          >
            {selected.length ? `${label}: ${selected.length}` : label}
            <ChevronDown
              aria-hidden
              className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`}
            />
          </Popover.Button>
          <Transition
            as={Fragment}
            enter="transition duration-150 ease-out"
            enterFrom="opacity-0 scale-95 -translate-y-2"
            enterTo="opacity-100 scale-100 translate-y-0"
            leave="transition duration-100 ease-in"
            leaveFrom="opacity-100 scale-100 translate-y-0"
            leaveTo="opacity-0 scale-95 -translate-y-2"
          >
            <Popover.Panel
              anchor={{ to: "bottom start", gap: 6, padding: 12 }}
              className="z-50 flex max-h-72 w-56 max-w-[calc(100vw-1.5rem)] flex-col overflow-auto rounded-xl border border-neutral-700 bg-neutral-900 text-sm shadow-xl"
            >
              <button
                className={`shrink-0 text-left px-3 py-2.5 rounded-xl transition hover:bg-primary-900/10 focus:bg-primary-900/10 ${!selected.length ? "text-blue-300 font-semibold" : "text-neutral-200"}`}
                type="button"
                onClick={clearAll}
              >
                {allLabel}
              </button>
              <div className="shrink-0 h-px bg-neutral-800 my-1" />
              {items.map((item) => (
                <label
                  key={String(item)}
                  className={`flex items-center gap-2 px-3 py-2.5 cursor-pointer hover:bg-primary-900/10 rounded-xl transition ${selected.includes(item) ? "text-blue-300 font-semibold" : "text-neutral-200"}`}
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
            </Popover.Panel>
          </Transition>
        </>
      )}
    </Popover>
  );
}

export default MultiSelectPopover;
