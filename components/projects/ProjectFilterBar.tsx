"use client";

import { RotateCcw } from "lucide-react";

import styles from "@/components/ui.module.css";
import { CollectionFilters, MultiSelectPopover } from "@/components/filters";
import { techFilters, getFilterLabel, getUILabel } from "@/config";

type Props = {
  searchText: string;
  onSearchChange: (val: string) => void;
  allTags: string[];
  selectedTags: string[];
  setSelectedTags: (val: string[]) => void;
  allTools: string[];
  selectedTools: string[];
  setSelectedTools: (val: string[]) => void;
  selectedGroups: string[];
  toggleGroupFilter: (name: string) => void;
  clearAll?: () => void;
};

export function ProjectFilterBar({
  searchText,
  onSearchChange,
  allTags,
  selectedTags,
  setSelectedTags,
  allTools,
  selectedTools,
  setSelectedTools,
  selectedGroups,
  toggleGroupFilter,
  clearAll,
}: Props) {
  return (
    <CollectionFilters
      filters={techFilters}
      label={getUILabel("technologies")}
      placeholder={getUILabel("searchPlaceholder")}
      query={searchText}
      selected={selectedGroups}
      onSearch={onSearchChange}
      onToggle={toggleGroupFilter}
    >
      <MultiSelectPopover
        allLabel={getFilterLabel("allTags")}
        items={allTags}
        label={getUILabel("tags")}
        selected={selectedTags}
        setSelected={setSelectedTags}
      />
      <MultiSelectPopover
        allLabel={getFilterLabel("allTools")}
        items={allTools}
        label={getUILabel("tools")}
        selected={selectedTools}
        setSelected={setSelectedTools}
      />
      {clearAll && (
        <button
          className={`${styles.option} inline-flex items-center gap-1.5 min-h-11 sm:min-h-10 px-2 text-sm enabled:text-blue-300 disabled:pointer-events-none disabled:opacity-60`}
          disabled={
            !searchText &&
            !selectedTags.length &&
            !selectedTools.length &&
            !selectedGroups.length
          }
          type="button"
          onClick={clearAll}
        >
          <RotateCcw aria-hidden size={14} />
          {getUILabel("reset")}
        </button>
      )}
    </CollectionFilters>
  );
}

export default ProjectFilterBar;
