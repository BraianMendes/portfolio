"use client";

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
          className="min-h-10 rounded-lg px-2 text-sm text-neutral-300 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-primary-400 disabled:text-neutral-500 disabled:hover:bg-transparent"
          disabled={
            !searchText &&
            !selectedTags.length &&
            !selectedTools.length &&
            !selectedGroups.length
          }
          type="button"
          onClick={clearAll}
        >
          {getUILabel("reset")}
        </button>
      )}
    </CollectionFilters>
  );
}

export default ProjectFilterBar;
