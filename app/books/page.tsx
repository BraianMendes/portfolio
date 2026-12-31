"use client";

import type { Book } from "@/lib/books/repository";

import { useMemo } from "react";
import { Card, CardBody, CardFooter } from "@heroui/react";

import booksDataRaw from "./books.json";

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
          <div className="col-span-full text-center text-neutral-400 text-lg py-12">
            No books found.
          </div>
        )}
        {filtered.map((book) => (
          <Card
            key={book.slug}
            className="flex flex-col rounded-2xl border border-neutral-800 bg-neutral-900"
          >
            <CardBody className="flex flex-col overflow-visible p-0">
              <h3 className="font-bold mt-4 mb-1 text-white leading-snug text-base px-4">
                {book.title}
              </h3>
              <p className="px-4 text-xs text-neutral-400">{book.author}</p>
              <p className="mt-3 px-4 text-sm leading-relaxed text-neutral-300">
                {book.recommendation}
              </p>
            </CardBody>
            <CardFooter className="mt-auto flex w-full flex-col items-start gap-2 p-4">
              <CollectionTopics topics={book.area} />
              <span className="text-xs text-neutral-400">{book.year}</span>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
