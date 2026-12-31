"use client";

import { useState, useMemo, Fragment } from "react";
import { Card, CardBody, CardFooter, Image } from "@heroui/react";
import { Transition, Dialog } from "@headlessui/react";

import certificationsData from "./certifications.json";

import { X } from "@/components/icons";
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
          <div className="col-span-full text-center text-neutral-400 text-lg py-12">
            No certificates found.
          </div>
        )}
        {filtered.map((cert) => (
          <Card
            key={cert.id}
            isHoverable
            className="relative flex flex-col cursor-pointer bg-neutral-900 border border-neutral-800 shadow-lg transition duration-150 ease-out hover:shadow-xl focus:shadow-xl active:shadow-lg"
          >
            <CardBody className="static flex-none overflow-visible p-0 flex flex-col">
              <button
                aria-haspopup="dialog"
                aria-label={`View certificate ${cert.title} in detail`}
                className="relative z-10 w-full h-[140px] bg-neutral-800 flex items-center justify-center rounded-t-2xl overflow-hidden group cursor-zoom-in"
                style={{ minHeight: 140, maxHeight: 180 }}
                type="button"
                onClick={() => openModal(cert, "image")}
              >
                <Image
                  alt={cert.title}
                  className="object-contain py-1 w-full h-full transition-transform group-hover:scale-105"
                  height={140}
                  src={cert.image}
                  style={{ maxHeight: 180, maxWidth: "100%" }}
                  width={240}
                />
              </button>
              <h3 className="font-bold mt-4 mb-1 text-white leading-snug text-base px-4 self-start text-left">
                <button
                  aria-haspopup="dialog"
                  className="text-left after:absolute after:inset-0 focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-primary"
                  type="button"
                  onClick={() => openModal(cert, "card")}
                >
                  {cert.title}
                </button>
              </h3>
              <div className="text-xs text-neutral-400 px-4">{cert.issuer}</div>
            </CardBody>

            <CardFooter className="mt-auto flex w-full flex-col items-start gap-2 p-4">
              <CollectionTopics topics={cert.tags} />
              <time className="text-xs text-neutral-400" dateTime={cert.date}>
                {new Date(cert.date + "T00:00:00Z").toLocaleDateString(
                  "en-US",
                  {
                    year: "numeric",
                    month: "short",
                    day: "2-digit",
                    timeZone: "UTC",
                  },
                )}
              </time>
            </CardFooter>
          </Card>
        ))}
      </div>

      <Transition as={Fragment} show={modalOpen}>
        <Dialog
          as="div"
          className="fixed inset-0 z-50 flex items-center justify-center"
          open={modalOpen}
          onClose={closeModal}
        >
          <Transition.Child
            as={Fragment}
            enter="transition-opacity duration-200"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div aria-hidden="true" className="fixed inset-0 bg-black/80" />
          </Transition.Child>

          <Transition.Child
            as={Fragment}
            enter="transition duration-200 transform"
            enterFrom="scale-90 opacity-0"
            enterTo="scale-100 opacity-100"
            leave="transition duration-150 transform"
            leaveFrom="scale-100 opacity-100"
            leaveTo="scale-90 opacity-0"
          >
            <Dialog.Panel className="relative z-50 max-h-[90dvh] overflow-y-auto bg-neutral-950 rounded-2xl p-4 max-w-2xl w-full flex flex-col items-center outline-none shadow-2xl">
              <button
                aria-label="Close modal"
                className="absolute top-3 right-3 p-2 rounded-full bg-neutral-900/70 hover:bg-neutral-800 hover:text-white cursor-pointer transition z-50"
                onClick={closeModal}
              >
                <X className="w-6 h-6 text-white" />
              </button>

              {modalCert && modalMode === "card" && (
                <>
                  <div className="w-full flex flex-col items-center mb-3">
                    <Image
                      alt={modalCert.title}
                      className="object-contain rounded-xl"
                      height={500}
                      src={modalCert.image}
                      style={{ maxHeight: 420, maxWidth: "100%" }}
                      width={800}
                    />
                  </div>
                  <div className="text-xl md:text-2xl font-bold text-white mb-1 text-center">
                    {modalCert.title}
                  </div>
                  <div className="text-sm text-neutral-400 mb-2">
                    {modalCert.issuer}
                  </div>
                  <div className="mb-2">
                    <CollectionTopics topics={modalCert.tags} />
                  </div>
                  <div className="text-xs text-neutral-400">
                    {new Date(modalCert.date + "T00:00:00Z").toLocaleDateString(
                      "en-US",
                      {
                        year: "numeric",
                        month: "short",
                        day: "2-digit",
                        timeZone: "UTC",
                      },
                    )}
                  </div>
                  {modalCert.certificateUrl && (
                    <a
                      className="text-primary-400 underline mt-2 text-sm hover:text-primary-300"
                      href={modalCert.certificateUrl}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      View original certificate
                    </a>
                  )}
                </>
              )}
              {modalCert && modalMode === "image" && (
                <div className="w-full flex flex-col items-center mb-3">
                  <Image
                    alt={modalCert.title}
                    className="object-contain rounded-xl"
                    height={500}
                    src={modalCert.image}
                    style={{ maxHeight: 420, maxWidth: "100%" }}
                    width={800}
                  />
                </div>
              )}
            </Dialog.Panel>
          </Transition.Child>
        </Dialog>
      </Transition>
    </div>
  );
}
