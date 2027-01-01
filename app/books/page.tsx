"use client";

import type { Book } from "@/lib/books/repository";

import { useMemo } from "react";
import { BookOpen, CalendarDays, SearchX } from "lucide-react";

import booksDataRaw from "./books.json";

import styles from "@/components/ui.module.css";
import { CollectionTopics } from "@/components/CollectionTopics";
import { title } from "@/components/primitives";
import { CollectionFilters, MultiSelectPopover } from "@/components/filters";
import { useToggleList } from "@/hooks/useToggleList";
import { useSearchQuery } from "@/hooks/useSearchQuery";
import { bookCategoryFilters, getFilterLabel } from "@/config";

const booksData: Book[] = booksDataRaw;

function getAllAreas(data: Book[]) {
  const set = new Set<string>();

  data.forEach((book) => book.area.forEach((a) => set.add(a)));

  return Array.from(set).sort();
}

function getAllYears(data: Book[]) {
  const set = new Set<number>();

  data.forEach((book) => set.add(book.year));

  return Array.from(set).sort((a, b) => b - a);
}

export default function BooksPage() {
  const allAreas = useMemo(() => getAllAreas(booksData), []);
  const allYears = useMemo(() => getAllYears(booksData), []);
  const { list: selectedAreas, setList: setSelectedAreas } =
    useToggleList<string>([]);
  const { list: selectedYears, setList: setSelectedYears } =
    useToggleList<number>([]);
  const { list: selectedCategories, toggle: toggleCategoryFilter } =
    useToggleList<string>([]);
  const { query: searchText, onChange: onSearchChange } = useSearchQuery("");

  const categoryFilters = bookCategoryFilters;

  const filtered = useMemo(() => {
    return booksData.filter((book) => {
      const areaMatch =
        !selectedAreas.length ||
        book.area.some((a) => selectedAreas.includes(a));
      const yearMatch =
        !selectedYears.length || selectedYears.includes(book.year);
      const categoryMatch =
        !selectedCategories.length ||
        selectedCategories.some((cat) => {
          const filter = categoryFilters.find((f) => f.name === cat);

          return (
            filter && filter.areas.some((area) => book.area.includes(area))
          );
        });
      const searchMatch =
        !searchText ||
        book.title.toLowerCase().includes(searchText.toLowerCase()) ||
        book.author.toLowerCase().includes(searchText.toLowerCase()) ||
        book.area.some((a) =>
          a.toLowerCase().includes(searchText.toLowerCase()),
        ) ||
        book.recommendation.toLowerCase().includes(searchText.toLowerCase());

      return areaMatch && yearMatch && categoryMatch && searchMatch;
    });
  }, [
    selectedAreas,
    selectedYears,
    selectedCategories,
    searchText,
    categoryFilters,
  ]);

  return (
    <div className="px-4 sm:px-8 py-6 max-w-[1440px] mx-auto">
      <h1 className={`${title()} text-left`}>Books I Recommend</h1>
      <CollectionFilters
        filters={categoryFilters}
        label="Categories:"
        placeholder="Search by title, author, area, year..."
        query={searchText}
        selected={selectedCategories}
        onSearch={onSearchChange}
        onToggle={toggleCategoryFilter}
      >
        <MultiSelectPopover<string>
          allLabel={getFilterLabel("allAreas")}
          items={allAreas}
          label="Areas"
          selected={selectedAreas}
          setSelected={setSelectedAreas}
        />
        <MultiSelectPopover<number>
          allLabel={getFilterLabel("allYears")}
          items={allYears}
          label="Year"
          selected={selectedYears}
          setSelected={setSelectedYears}
        />
      </CollectionFilters>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-7 mt-6 sm:mt-10">
        {filtered.length === 0 && (
          <div
            className={`${styles.surface} col-span-full text-center text-slate-300 text-base py-10`}
            role="status"
          >
            <SearchX
              aria-hidden
              className="mx-auto mb-3 text-blue-300"
              size={24}
            />
            No books found.
          </div>
        )}
        {filtered.map((book) => (
          <article
            key={book.slug}
            className={`${styles.surface} ${styles.entry} p-4`}
          >
            <div>
              <h3 className="mb-1.5 text-balance text-lg font-semibold leading-snug tracking-tight text-white">
                {book.title}
              </h3>
              <p className="flex items-start gap-1.5 text-sm leading-relaxed text-slate-300">
                <BookOpen
                  aria-hidden
                  className="mt-1 shrink-0 text-blue-300"
                  size={14}
                />
                {book.author}
              </p>
            </div>
            <p className="text-sm text-pretty leading-relaxed text-slate-300">
              {book.recommendation}
            </p>
            <footer className="mt-auto flex flex-col items-start gap-3 border-t border-slate-300/10 pt-3.5">
              <CollectionTopics topics={book.area} />
              <span className="mt-auto inline-flex items-center gap-1.5 text-xs font-medium tabular-nums text-slate-400">
                <CalendarDays aria-hidden size={14} />
                {book.year}
              </span>
            </footer>
          </article>
        ))}
      </div>
    </div>
  );
}
