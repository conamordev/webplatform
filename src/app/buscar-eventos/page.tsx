"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth, EventData } from "@/lib/auth-context";

const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCYbMXNEVUuqzIX8iGvnxhtfShgp9MXa8q0in2AX_R9DUJpEumkO6ryLDsqKyDaQdNxf9fhOXHSfMUrPmZATS9asqxNYb48d11HYA7GXwCuf3FTUMkzdaVJSpysJPBqu87tAGF3gyi30x7Yj3sq9hcWxEwxzTxIqXutHzuYZhs6kAiwZq_UNwdmIRB5lE243ikORTsn8ZcYGukdFjV7UXyKR4P_5ThMlq2VVYgZbqRga6cMDu1oqnB-LiYccbmXUZkvI-Q1i74le3M";

const HERO_FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=85";

const FEATURED_EXPERIENCES: {
  title: string;
  categoryLabel: string;
  filterType: string;
  image: string;
  alt: string;
  offsetClass?: string;
}[] = [
  {
    title: "Boda de Ensueño",
    categoryLabel: "Boda de Gala",
    filterType: "Boda",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",
    alt: "Boda de Ensueño",
  },
  {
    title: "Baby Shower",
    categoryLabel: "Social",
    filterType: "Baby Shower",
    image:
      "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1200&q=85",
    alt: "Baby Shower",
    offsetClass: "md:translate-y-12",
  },
  {
    title: "Cumpleaños",
    categoryLabel: "Social",
    filterType: "Cumpleaños",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=85",
    alt: "Cumpleaños",
  },
];

const SPANISH_MONTHS: Record<string, number> = {
  enero: 0,
  febrero: 1,
  marzo: 2,
  abril: 3,
  mayo: 4,
  junio: 5,
  julio: 6,
  agosto: 7,
  septiembre: 8,
  setiembre: 8,
  octubre: 9,
  noviembre: 10,
  diciembre: 11,
};

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function parseEventDate(evt: EventData): Date | null {
  const candidates = [evt.countdownTargetDate, evt.date].filter(
    (v): v is string => Boolean(v && v.trim())
  );

  for (const raw of candidates) {
    const trimmed = raw.trim();

    // ISO date format: YYYY-MM-DD or YYYY-MM-DDTHH:mm:ss
    const isoMatch = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (isoMatch) {
      const year = Number(isoMatch[1]);
      const month = Number(isoMatch[2]) - 1;
      const day = Number(isoMatch[3]);
      return new Date(year, month, day);
    }

    // Spanish date format: "14 de Noviembre, 2026" or "14 de noviembre de 2026"
    const esMatch = normalizeText(trimmed).match(
      /(\d{1,2})\s+de\s+([a-z]+)[,\s]+(?:de\s+)?(\d{4})/
    );
    if (esMatch) {
      const day = Number(esMatch[1]);
      const month = SPANISH_MONTHS[esMatch[2]];
      const year = Number(esMatch[3]);
      if (month !== undefined) {
        return new Date(year, month, day);
      }
    }

    const parsed = new Date(trimmed);
    if (!Number.isNaN(parsed.getTime())) {
      return new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate());
    }
  }

  return null;
}

function parseInputDate(value: string): Date | null {
  if (!value) return null;
  const match = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;
  return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
}

export default function BuscarEventosPage() {
  const { events, isLoggedIn } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [startFocused, setStartFocused] = useState(false);
  const [endFocused, setEndFocused] = useState(false);
  const [showAllResults, setShowAllResults] = useState(false);
  const [heroSrc, setHeroSrc] = useState(HERO_IMAGE);
  const [activeExperienceSlide, setActiveExperienceSlide] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const pointerDragRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });

  const hasActiveFilters = Boolean(
    searchTerm.trim() || selectedType || startDate || endDate
  );

  const filteredEvents = useMemo(() => {
    const query = normalizeText(searchTerm.trim());
    const startBound = parseInputDate(startDate);
    const endBound = parseInputDate(endDate);

    return events.filter((evt) => {
      const searchable = normalizeText(
        [
          evt.title,
          evt.hostNames,
          evt.city,
          evt.locationName,
          evt.type,
          evt.story || "",
          evt.brandTitle || "",
        ].join(" ")
      );

      const matchesQuery = !query || searchable.includes(query);
      const matchesType = !selectedType || evt.type === selectedType;

      let matchesDate = true;
      if (startBound || endBound) {
        const evtDate = parseEventDate(evt);
        if (!evtDate) {
          matchesDate = false;
        } else {
          if (startBound && evtDate < startBound) matchesDate = false;
          if (endBound && evtDate > endBound) matchesDate = false;
        }
      }

      return matchesQuery && matchesType && matchesDate;
    });
  }, [events, searchTerm, selectedType, startDate, endDate]);

  const shouldShowResults =
    (hasActiveFilters || showAllResults) && filteredEvents.length > 0;

  const scrollToResults = () => {
    const el = document.getElementById("resultados-busqueda");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hasActiveFilters) {
      setShowAllResults(true);
    }
    scrollToResults();
  };

  const handleResetFilters = () => {
    setSearchTerm("");
    setSelectedType("");
    setStartDate("");
    setEndDate("");
    setShowAllResults(false);
  };

  const handleSelectExperience = (filterType: string) => {
    setSearchTerm("");
    setStartDate("");
    setEndDate("");
    setShowAllResults(false);
    setSelectedType(filterType);
    scrollToResults();
  };

  const handleViewAll = () => {
    setSearchTerm("");
    setSelectedType("");
    setStartDate("");
    setEndDate("");
    setShowAllResults(true);
    scrollToResults();
  };

  const scrollToSlide = (idx: number) => {
    const el = carouselRef.current;
    setActiveExperienceSlide(idx);
    if (el) {
      el.scrollTo({ left: idx * el.clientWidth, behavior: "smooth" });
    }
  };

  const handlePrevSlide = () => {
    const nextIdx =
      activeExperienceSlide === 0
        ? FEATURED_EXPERIENCES.length - 1
        : activeExperienceSlide - 1;
    scrollToSlide(nextIdx);
  };

  const handleNextSlide = () => {
    const nextIdx =
      activeExperienceSlide === FEATURED_EXPERIENCES.length - 1
        ? 0
        : activeExperienceSlide + 1;
    scrollToSlide(nextIdx);
  };

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el || el.clientWidth === 0) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    const clamped = Math.max(0, Math.min(FEATURED_EXPERIENCES.length - 1, idx));
    if (clamped !== activeExperienceSlide) {
      setActiveExperienceSlide(clamped);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    const el = carouselRef.current;
    if (!el) return;
    pointerDragRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = carouselRef.current;
    if (!el || !pointerDragRef.current.active) return;
    const delta = e.clientX - pointerDragRef.current.startX;
    if (Math.abs(delta) > 8) {
      pointerDragRef.current.moved = true;
    }
    el.scrollLeft = pointerDragRef.current.startScrollLeft - delta;
  };

  const handleMouseUpOrLeave = () => {
    const el = carouselRef.current;
    if (!pointerDragRef.current.active) return;
    pointerDragRef.current.active = false;
    if (el && el.clientWidth > 0) {
      const idx = Math.round(el.scrollLeft / el.clientWidth);
      scrollToSlide(
        Math.max(0, Math.min(FEATURED_EXPERIENCES.length - 1, idx))
      );
    }
    setTimeout(() => {
      pointerDragRef.current.moved = false;
    }, 50);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface selection:bg-primary selection:text-white overflow-x-hidden">
      <Navbar />

      <main className="flex-1">
        {/* Full-width Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-16">
          <div className="absolute inset-0 z-0">
            <img
              alt="Gala Event Background"
              className="w-full h-full object-cover object-center"
              src={heroSrc}
              onError={() => {
                if (heroSrc !== HERO_FALLBACK_IMAGE) {
                  setHeroSrc(HERO_FALLBACK_IMAGE);
                }
              }}
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>

          <div className="relative z-10 w-full max-w-4xl px-5 md:px-6 mt-12 md:mt-16">
            <div className="bg-white/95 backdrop-blur-md p-8 md:p-12 border border-accent-gold/50 shadow-2xl rounded-3xl">
              <div className="text-center mb-8">
                <h1 className="font-serif text-3xl sm:text-4xl md:text-[48px] md:leading-[56px] font-bold text-primary mb-4">
                  Encuentra una Celebración
                </h1>
                <div className="h-[1px] w-24 mx-auto bg-gradient-to-r from-transparent via-accent-gold to-transparent" />
              </div>

              <form onSubmit={handleSearchSubmit} className="space-y-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="relative flex-grow">
                    <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-primary pointer-events-none">
                      search
                    </span>
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Busca por nombre, lugar o temática..."
                      aria-label="Buscar evento por nombre, lugar o temática"
                      className="w-full pl-14 pr-11 py-4 bg-background/30 border border-primary/20 rounded-full focus:ring-1 focus:ring-primary focus:border-primary outline-none font-body text-on-surface placeholder:text-on-surface-variant/60 transition-all"
                    />
                    {searchTerm && (
                      <button
                        type="button"
                        onClick={() => setSearchTerm("")}
                        aria-label="Limpiar búsqueda"
                        className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-on-surface-variant/60 hover:text-primary rounded-full transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-base">
                          close
                        </span>
                      </button>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="bg-primary text-white px-12 py-4 font-sans text-xs font-semibold hover:bg-accent-gold hover:text-primary transition-all duration-500 uppercase tracking-widest rounded-full shadow-2xl shrink-0 cursor-pointer"
                  >
                    BUSCAR
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-primary/10">
                  {/* Tipo de Evento */}
                  <div className="w-full relative">
                    <select
                      value={selectedType}
                      onChange={(e) => setSelectedType(e.target.value)}
                      aria-label="Filtrar por tipo de evento"
                      className="w-full appearance-none bg-transparent border-b border-primary/30 py-2 pr-8 font-body text-sm focus:border-primary outline-none cursor-pointer text-on-surface"
                    >
                      <option value="">Tipo de Evento</option>
                      <option value="Boda">Bodas de Gala</option>
                      <option value="Networking">Corporativo de Lujo</option>
                      <option value="Evento Privado">Encuentro Social</option>
                      <option value="Baby Shower">Baby Shower</option>
                      <option value="Cumpleaños">Cumpleaños</option>
                      <option value="Bautizo">Bautizo</option>
                      <option value="Otro">Otro</option>
                    </select>
                    <span className="material-symbols-outlined absolute right-0 top-1/2 -translate-y-1/2 text-lg text-primary pointer-events-none">
                      expand_more
                    </span>
                  </div>

                  {/* Fecha de Inicio */}
                  <div className="w-full relative">
                    <input
                      type={startFocused || startDate ? "date" : "text"}
                      value={startDate}
                      onFocus={() => setStartFocused(true)}
                      onBlur={() => setStartFocused(false)}
                      onChange={(e) => setStartDate(e.target.value)}
                      placeholder="Fecha de Inicio"
                      aria-label="Fecha de inicio"
                      className="w-full bg-transparent border-b border-primary/30 py-2 pr-7 font-body text-sm focus:border-primary outline-none cursor-pointer text-on-surface placeholder:text-on-surface"
                    />
                    {!startFocused && !startDate && (
                      <span className="material-symbols-outlined absolute right-0 top-1/2 -translate-y-1/2 text-[18px] text-primary/40 pointer-events-none">
                        calendar_today
                      </span>
                    )}
                  </div>

                  {/* Fecha de Fin */}
                  <div className="w-full relative">
                    <input
                      type={endFocused || endDate ? "date" : "text"}
                      value={endDate}
                      onFocus={() => setEndFocused(true)}
                      onBlur={() => setEndFocused(false)}
                      onChange={(e) => setEndDate(e.target.value)}
                      placeholder="Fecha de Fin"
                      aria-label="Fecha de fin"
                      className="w-full bg-transparent border-b border-primary/30 py-2 pr-7 font-body text-sm focus:border-primary outline-none cursor-pointer text-on-surface placeholder:text-on-surface"
                    />
                    {!endFocused && !endDate && (
                      <span className="material-symbols-outlined absolute right-0 top-1/2 -translate-y-1/2 text-[18px] text-primary/40 pointer-events-none">
                        calendar_today
                      </span>
                    )}
                  </div>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* Results / Empty State Section */}
        <section
          id="resultados-busqueda"
          className="max-w-[1280px] mx-auto px-5 sm:px-8 md:px-16 lg:px-20 py-20 scroll-mt-24"
        >
          {shouldShowResults ? (
            <div className="space-y-10">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 pb-4 border-b border-primary/15">
                <span className="font-sans text-xs uppercase tracking-[0.25em] font-semibold text-on-surface-variant">
                  Resultados ({filteredEvents.length}{" "}
                  {filteredEvents.length === 1
                    ? "evento encontrado"
                    : "eventos encontrados"}
                  )
                </span>
                {(hasActiveFilters || showAllResults) && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="font-sans text-xs text-primary hover:underline font-semibold uppercase tracking-widest self-start sm:self-auto cursor-pointer"
                  >
                    Restablecer filtros
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 min-[1140px]:grid-cols-3 gap-8">
                {filteredEvents.map((evt) => (
                  <div
                    key={evt.id}
                    className="w-full md:min-w-[300px] bg-white rounded-3xl overflow-hidden border border-accent-gold/40 shadow-2xl transition-all duration-300 flex flex-col group"
                  >
                    <div className="relative h-64 overflow-hidden">
                      <img
                        src={evt.coverImage}
                        alt={evt.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                      <div className="absolute top-4 left-4">
                        <span className="px-3.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white font-sans text-[10px] uppercase tracking-widest font-semibold border border-white/20">
                          {evt.type}
                        </span>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <span className="text-[10px] font-sans uppercase tracking-widest text-accent-gold block font-semibold">
                          {evt.date}
                        </span>
                        <h3 className="font-serif text-xl font-bold line-clamp-1">
                          {evt.title}
                        </h3>
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <p className="text-xs text-on-surface-variant font-sans">
                          <strong className="text-on-surface">
                            Anfitriones:
                          </strong>{" "}
                          {evt.hostNames}
                        </p>
                        <p className="text-xs text-on-surface-variant font-sans flex items-center gap-1">
                          <span className="material-symbols-outlined text-sm text-primary">
                            location_on
                          </span>
                          <span className="line-clamp-1">
                            {evt.locationName}, {evt.city}
                          </span>
                        </p>
                        {evt.story && (
                          <p className="font-body text-xs text-on-surface-variant line-clamp-2 italic pt-1">
                            &ldquo;{evt.story}&rdquo;
                          </p>
                        )}
                      </div>

                      <div className="pt-4 border-t border-muted-border flex items-center justify-between gap-3">
                        <span className="text-[11px] font-sans text-primary font-semibold">
                          {evt.gifts.length}{" "}
                          {evt.gifts.length === 1
                            ? "regalo activo"
                            : "regalos activos"}
                        </span>
                        <Link
                          href={`/evento/${evt.slug}`}
                          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-primary text-white font-sans text-xs uppercase tracking-widest hover:bg-accent-gold hover:text-primary transition-all duration-300 shadow-2xl"
                        >
                          <span>Ver Evento</span>
                          <span className="material-symbols-outlined text-xs">
                            arrow_forward
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* Empty State Section (Stitch Design) */
            <div className="text-center py-20 px-6 bg-surface-container/40 border border-dashed border-primary/20 rounded-3xl">
              <div className="mb-8 flex justify-center">
                <div className="relative">
                  <div className="w-32 h-32 rounded-full border border-primary/20 flex items-center justify-center animate-pulse">
                    <span
                      className="material-symbols-outlined text-[64px] text-primary/40"
                      style={{ fontVariationSettings: "'wght' 100" }}
                    >
                      featured_seasonal_and_gifts
                    </span>
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-background p-2 rounded-full border border-primary/10">
                    <span className="material-symbols-outlined text-primary">
                      sentiment_dissatisfied
                    </span>
                  </div>
                </div>
              </div>

              <h3 className="font-serif text-2xl sm:text-[32px] sm:leading-[40px] font-semibold mb-4 text-primary">
                No hemos encontrado ningún resultado
              </h3>
              <p className="font-body text-on-surface-variant max-w-md mx-auto mb-12 leading-relaxed">
                Parece que actualmente no hay eventos que coincidan con tu
                búsqueda. Prueba aplicando nuevos filtros o descubre cómo crear
                tu propia celebración inolvidable.
              </p>

              <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
                <Link
                  href="/crear-evento"
                  className="bg-primary text-white px-12 py-4 font-sans text-xs font-semibold hover:bg-accent-gold hover:text-primary transition-all duration-500 uppercase tracking-widest rounded-full shadow-2xl"
                >
                  Crear evento
                </Link>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="font-sans font-semibold text-primary/70 hover:text-primary transition-colors border-b border-transparent hover:border-primary uppercase tracking-widest text-xs cursor-pointer"
                  >
                    Restablecer filtros
                  </button>
                )}

                {isLoggedIn ? (
                  <Link
                    href="/perfil?tab=eventos"
                    className="font-sans font-semibold text-primary/60 hover:text-primary transition-colors border-b border-transparent hover:border-primary uppercase tracking-widest text-xs"
                  >
                    Ir a Mis eventos
                  </Link>
                ) : (
                  <Link
                    href="/iniciar-sesion"
                    className="font-sans font-semibold text-primary/60 hover:text-primary transition-colors border-b border-transparent hover:border-primary uppercase tracking-widest text-xs"
                  >
                    Iniciar sesión
                  </Link>
                )}
              </div>
            </div>
          )}
        </section>

        {/* Featured Experiences Section */}
        <section className="max-w-[1280px] mx-auto px-5 sm:px-8 md:px-16 lg:px-20 py-20 md:py-32">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 mb-16">
            <div>
              <span className="font-sans font-semibold text-primary mb-2 block uppercase tracking-[0.4em] text-xs">
                Inspiración
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-[48px] md:leading-[56px] font-bold text-primary">
                Experiencias Destacadas
              </h2>
            </div>

            <button
              type="button"
              onClick={handleViewAll}
              className="font-sans font-semibold text-primary border-b border-primary uppercase tracking-widest text-xs pb-1 self-start sm:self-auto hover:opacity-75 transition-opacity cursor-pointer"
            >
              Ver todo
            </button>
          </div>

          {/* Mobile (< 768px): Carrusel swipe nativo de 1 tarjeta a la vez */}
          <div className="md:hidden">
            <div
              ref={carouselRef}
              onScroll={handleCarouselScroll}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUpOrLeave}
              onMouseLeave={handleMouseUpOrLeave}
              className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth select-none cursor-grab active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              style={{ WebkitOverflowScrolling: "touch" }}
            >
              {FEATURED_EXPERIENCES.map((item) => (
                <div
                  key={item.title}
                  className="w-full shrink-0 snap-center snap-always px-1"
                >
                  <button
                    type="button"
                    onClick={() => {
                      if (!pointerDragRef.current.moved) {
                        handleSelectExperience(item.filterType);
                      }
                    }}
                    className="group cursor-pointer text-left w-full"
                  >
                    <div className="relative aspect-[3/2] mb-5 border-2 border-accent-gold rounded-3xl overflow-hidden shadow-2xl">
                      <img
                        alt={item.alt}
                        draggable={false}
                        className="w-full h-full object-cover group-hover:scale-105 transition-all duration-1000 pointer-events-none"
                        src={item.image}
                      />
                      <div className="absolute inset-3 border-2 border-accent-gold rounded-2xl pointer-events-none z-10" />
                    </div>
                    <span className="font-sans font-semibold text-accent-gold uppercase tracking-[0.3em] text-[10px] block">
                      {item.categoryLabel}
                    </span>
                    <h4 className="font-serif text-2xl font-semibold mt-2 text-primary group-hover:opacity-80 transition-opacity">
                      {item.title}
                    </h4>
                  </button>
                </div>
              ))}
            </div>

            {/* Controles del carrusel */}
            <div className="mt-8 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                {FEATURED_EXPERIENCES.map((item, idx) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => scrollToSlide(idx)}
                    aria-label={`Ver ${item.title}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      activeExperienceSlide === idx
                        ? "w-8 bg-primary"
                        : "w-2 bg-primary/25 hover:bg-primary/50"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrevSlide}
                  aria-label="Experiencia anterior"
                  className="w-11 h-11 rounded-full border border-primary/25 bg-white text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-md cursor-pointer"
                >
                  <span className="material-symbols-outlined text-xl">
                    chevron_left
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleNextSlide}
                  aria-label="Siguiente experiencia"
                  className="w-11 h-11 rounded-full border border-primary/25 bg-white text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-md cursor-pointer"
                >
                  <span className="material-symbols-outlined text-xl">
                    chevron_right
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Desktop (>= 768px): Grid escalonado de 3 columnas */}
          <div className="hidden md:grid md:grid-cols-3 gap-12 md:pb-12">
            {FEATURED_EXPERIENCES.map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => handleSelectExperience(item.filterType)}
                className={`group cursor-pointer text-left w-full ${
                  item.offsetClass || ""
                }`}
              >
                <div className="relative aspect-[3/4] mb-6 border-2 border-accent-gold rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    alt={item.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-1000"
                    src={item.image}
                  />
                  <div className="absolute inset-4 border-2 border-accent-gold rounded-2xl pointer-events-none z-10" />
                </div>
                <span className="font-sans font-semibold text-accent-gold uppercase tracking-[0.3em] text-[10px] block">
                  {item.categoryLabel}
                </span>
                <h4 className="font-serif text-2xl sm:text-[32px] sm:leading-[40px] font-semibold mt-2 text-primary group-hover:opacity-80 transition-opacity">
                  {item.title}
                </h4>
              </button>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
