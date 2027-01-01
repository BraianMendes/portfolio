"use client";

import { useState, useMemo, Fragment } from "react";
import Image from "next/image";
import {
  Expand,
  ArrowUpRight,
  CalendarDays,
  Landmark,
  SearchX,
} from "lucide-react";
import { Transition, Dialog } from "@headlessui/react";

import certificationsData from "./certifications.json";

import { X } from "@/components/icons";
import styles from "@/components/ui.module.css";
import { CollectionTopics } from "@/components/CollectionTopics";
import { title } from "@/components/primitives";
import { CollectionFilters, MultiSelectPopover } from "@/components/filters";
import { useToggleList } from "@/hooks/useToggleList";
import { useSearchQuery } from "@/hooks/useSearchQuery";
import { certificationsTechFilters as techFilters } from "@/config";
import {
  toCertTechMap,
  useCertificationsFilterFactory,
} from "@/lib/certifications";
import { getFilterLabel } from "@/config";

type CertType = (typeof certificationsData)[number];

function formatDate(date: string) {
  return new Date(date + "T00:00:00Z").toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    timeZone: "UTC",
  });
}

function getAllYears(data: typeof certificationsData) {
  const years = new Set<number>();

  data.forEach((cert) => {
    if (cert.date) years.add(new Date(cert.date).getFullYear());
  });

  return Array.from(years).sort((a, b) => b - a);
}

function getAllTags(data: typeof certificationsData) {
  const tags = new Set<string>();

  data.forEach((cert) => cert.tags.forEach((t) => tags.add(t)));

  return Array.from(tags).sort();
}

function getAllIssuers(data: typeof certificationsData) {
  const issuers = new Set<string>();

  data.forEach((cert) => cert.issuer && issuers.add(cert.issuer));

  return Array.from(issuers).sort();
}

export default function CertificationsPage() {
  const getFacade = useCertificationsFilterFactory();
  const allTags = useMemo(() => getAllTags(certificationsData), []);
  const allYears = useMemo(() => getAllYears(certificationsData), []);
  const allIssuers = useMemo(() => getAllIssuers(certificationsData), []);
  const { list: selectedTags, setList: setSelectedTags } =
    useToggleList<string>([]);
  const { list: selectedYears, setList: setSelectedYears } =
    useToggleList<number>([]);
  const { list: selectedIssuers, setList: setSelectedIssuers } =
    useToggleList<string>([]);
  const { list: selectedLanguages, toggle: toggleLanguageFilter } =
    useToggleList<string>([]);
  const { query: searchText, onChange: onSearchChange } = useSearchQuery("");

  const [modalOpen, setModalOpen] = useState(false);
  const [modalCert, setModalCert] = useState<CertType | null>(null);
  const [modalMode, setModalMode] = useState<"card" | "image">("image");
  const filtered = useMemo(() => {
    const facade = getFacade();

    return facade.filter(
      certificationsData,
      {
        selectedTags,
        selectedIssuers,
        selectedYears,
        selectedGroups: selectedLanguages,
        searchText,
      },
      toCertTechMap(techFilters),
    );
  }, [
    selectedTags,
    selectedYears,
    selectedIssuers,
    selectedLanguages,
    searchText,
    getFacade,
  ]);

  function openModal(cert: CertType, mode: "card" | "image" = "image") {
    setModalCert(cert);
    setModalOpen(true);
    setModalMode(mode);
  }
  function closeModal() {
    setModalOpen(false);
  }

  return (
    <div className="px-4 sm:px-8 py-6 max-w-[1440px] mx-auto">
      <h1 className={title()}>Certifications</h1>

      <CollectionFilters
        filters={techFilters}
        label="Technologies:"
        placeholder="Search by title, area, institution..."
        query={searchText}
        selected={selectedLanguages}
        onSearch={onSearchChange}
        onToggle={toggleLanguageFilter}
      >
        <MultiSelectPopover
          allLabel={getFilterLabel("allAreas")}
          items={allTags}
          label="Areas"
          selected={selectedTags}
          setSelected={setSelectedTags}
        />
        <MultiSelectPopover
          allLabel={getFilterLabel("allYears")}
          items={allYears}
          label="Year"
          selected={selectedYears}
          setSelected={setSelectedYears}
        />
        <MultiSelectPopover
          allLabel={getFilterLabel("allInstitutions")}
          items={allIssuers}
          label="Institution"
          selected={selectedIssuers}
          setSelected={setSelectedIssuers}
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
            No certificates found.
          </div>
        )}
        {filtered.map((cert) => (
          <article
            key={cert.id}
            className={`${styles.surface} ${styles.entry} ${styles.interactive} group relative cursor-pointer`}
          >
            <button
              aria-haspopup="dialog"
              aria-label={`View certificate ${cert.title} in detail`}
              className={`${styles.preview} ${styles.interactive} relative z-10 mx-2.5 mt-2.5 flex h-[140px] shrink-0 cursor-zoom-in items-center justify-center overflow-hidden p-1.5`}
              type="button"
              onClick={() => openModal(cert, "image")}
            >
              <Image
                alt={cert.title}
                className="h-full w-full object-contain"
                height={140}
                sizes="(min-width: 1024px) 270px, (min-width: 640px) 50vw, 100vw"
                src={cert.image}
                width={240}
              />
              <span className="absolute right-1.5 top-1.5 inline-flex size-7 items-center justify-center rounded-[10px] border border-slate-300/25 bg-[#090f17] text-slate-200 shadow-md group-hover:text-blue-300">
                <Expand aria-hidden size={15} />
              </span>
            </button>
            <div className="px-4">
              <h3 className="mb-1.5 text-lg font-semibold leading-snug tracking-tight text-white group-hover:text-[#88c6ff] motion-safe:transition-colors">
                <button
                  aria-haspopup="dialog"
                  className="text-left text-balance after:absolute after:inset-0 after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-[#429fff]"
                  type="button"
                  onClick={() => openModal(cert, "card")}
                >
                  {cert.title}
                </button>
              </h3>
              <p className="flex items-start gap-1.5 text-sm leading-relaxed text-slate-300">
                <Landmark
                  aria-hidden
                  className="mt-1 shrink-0 text-blue-300"
                  size={14}
                />
                {cert.issuer}
              </p>
            </div>
            <footer className="mx-4 mb-4 mt-auto flex flex-col items-start gap-3 border-t border-slate-300/10 pt-3.5">
              <CollectionTopics topics={cert.tags} />
              <time
                className="mt-auto inline-flex items-center gap-1.5 text-xs font-medium tabular-nums text-slate-400"
                dateTime={cert.date}
              >
                <CalendarDays aria-hidden size={14} />
                {formatDate(cert.date)}
              </time>
            </footer>
          </article>
        ))}
      </div>

      <Transition as={Fragment} show={modalOpen}>
        <Dialog
          as="div"
          className="fixed inset-0 z-50 flex items-center justify-center p-3"
          open={modalOpen}
          onClose={closeModal}
        >
          <Transition.Child
            as={Fragment}
            enter="motion-safe:transition-opacity motion-safe:duration-200"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="motion-safe:transition-opacity motion-safe:duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div aria-hidden="true" className="fixed inset-0 bg-black/85" />
          </Transition.Child>

          <Transition.Child
            as={Fragment}
            enter="motion-safe:transition motion-safe:duration-200"
            enterFrom="motion-safe:scale-95 opacity-0"
            enterTo="scale-100 opacity-100"
            leave="motion-safe:transition motion-safe:duration-150"
            leaveFrom="scale-100 opacity-100"
            leaveTo="motion-safe:scale-95 opacity-0"
          >
            <Dialog.Panel
              className={`${styles.surface} relative z-50 max-h-[90dvh] w-full max-w-2xl overflow-y-auto text-white outline-none`}
            >
              <div className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b border-slate-300/10 bg-[#0c1622] pl-4 pr-1 py-1">
                <Dialog.Title className="min-w-0 text-sm font-medium text-blue-200">
                  {modalMode === "card"
                    ? "Certificate details"
                    : modalCert?.title}
                </Dialog.Title>
                <button
                  aria-label="Close modal"
                  className={`${styles.icon} flex size-11 shrink-0 items-center justify-center`}
                  type="button"
                  onClick={closeModal}
                >
                  <X aria-hidden size={21} />
                </button>
              </div>
              {modalCert && (
                <div className="p-3 sm:p-4">
                  <div className={`${styles.preview} overflow-hidden`}>
                    <Image
                      alt={modalCert.title}
                      className="max-h-[max(12rem,60dvh)] w-full object-contain"
                      height={500}
                      sizes="(min-width: 704px) 640px, 100vw"
                      src={modalCert.image}
                      width={800}
                    />
                  </div>
                  {modalMode === "card" && (
                    <div className="flex flex-col items-start gap-3 px-1 pt-5 pb-1">
                      <h2 className="text-balance text-xl font-semibold tracking-tight sm:text-2xl">
                        {modalCert.title}
                      </h2>
                      <p className="text-sm text-slate-300">
                        {modalCert.issuer} ·{" "}
                        <time dateTime={modalCert.date}>
                          {formatDate(modalCert.date)}
                        </time>
                      </p>
                      <CollectionTopics topics={modalCert.tags} />
                      {modalCert.certificateUrl && (
                        <a
                          className={`${styles.action} mt-2`}
                          href={modalCert.certificateUrl}
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          View original certificate{" "}
                          <ArrowUpRight aria-hidden size={16} />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              )}
            </Dialog.Panel>
          </Transition.Child>
        </Dialog>
      </Transition>
    </div>
  );
}
