"use client";

import React, { useState, useRef, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth, EventData } from "@/lib/auth-context";
import ImageUploadDropzone from "@/components/ui/ImageUploadDropzone";

interface CelebrationCardItem {
  type: EventData["type"];
  title: string;
  subtitle: string;
  cardImage: string;
  defaultCover: string;
}

const HERO_BG_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDEGfhBNwdPPXf40CUaFjlmf2CzNazd6Y6AmBmndQkAbebrNC_XtN1WIFne9tRKGD_8-1zN_rB8Zyf5mBZUlj853vGUP5x4laR7J-p9NjGEJVq7BjFWzOJkOxpqfO6jpLNccaZRLgX08-AlaxUiY48hDKr-nPVFGix46KD1LTRcHAnZfdRNjNekWNX5K-pP-5GLU_74xqWXaEeLsfZ-cvRu8ICSClpkch-X4TQs2QK-ETFl9mIbbGcFbZu76-xuwwqGh2mqHsFfG3w";

const CELEBRATION_CARDS: CelebrationCardItem[] = [
  {
    type: "Boda",
    title: "Boda de Ensueño",
    subtitle: "Tradición y Elegancia",
    cardImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD4Hhw1EMV6Cq0G1IfROZV_dKovmn2oZtPm19ig1Z9nUy9j7TIKpb896tTb_s0DqhArEZQM_ez3TTHVYsxiTS4Pi4t3BohraxiqUXISvfS8NmzM4k8_qLOxLTN9hV2Gpc8T60QfC_sYk4DxU5hcz62dF2Yr8nImpMRObC3upUVMWBZH_bGwVmv2Qto0V_j7rtbi_HMDTiSKE-JdsgtOXx_i9fb6ra4DJjY8hFEvhzaO5l9ZpJXn_MgpOJA7TAREwIH_lUH4JxVLO1A",
    defaultCover:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=80",
  },
  {
    type: "Baby Shower",
    title: "Baby Shower",
    subtitle: "Nuevos Comienzos",
    cardImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD7J_XHGi_WMDIsfsUaNIGFsx9Y4Rt7uAZmBqp8zu09Ghhc1UhLd27Er_o7im9s9citBawU1AGYyXisdJ6tXh1-IKVzOXD3EfKeaWF8Mpien7WtrnJm0r14uDdc70x6XW2x7qKsrd8h73LET7kvniFIGFYplWmlxtfrPXhtD4AKFwwN0OyDe8E8DdxIu7keStP7uY1Mtdr44zeHbzxGWt4sEs7OIEYxSkZ-cigqMwEKWXdODHv_IbqxLDc_I0jambrusUBAmI0kMNo",
    defaultCover:
      "https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=2000&q=80",
  },
  {
    type: "Cumpleaños",
    title: "Cumpleaños",
    subtitle: "Hitos Inolvidables",
    cardImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCHCV4gz7B46Ht_NWIW4mK-gHUOArxA0H9kyM17JZg7plnuXRuHaB6bNMxlmlPvKIiatVUR1i5cZgBQbnjmdSchgmtHt7dnYEZZ5AcNTfDX3ADgUyp_SjWcBavPGyJ_a6kr6ll5m5-WGMarJA_4hoaFmwtVzuwk5zegLRNuusD_Q9rkyR8k5_O7yrYR484oBjI8VG8DWyI6TwDfPG5ag0ZdnxVwq1vIg5pCKj2N5H2E1mDpHi93UFhZKwfpLTsXLn-Ge23k2oN7CjA",
    defaultCover:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=2000&q=80",
  },
  {
    type: "Bautizo",
    title: "Bautizo",
    subtitle: "Luz y Bendición",
    cardImage:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80",
    defaultCover:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=2000&q=80",
  },
  {
    type: "Otro",
    title: "Otra celebración",
    subtitle: "Momentos a Medida",
    cardImage:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC3yBwWQIswr9DsVPBPl_1JsyF03C4MZ5mwiyMG1TauY9cTpgvmmJv7Ytzso117E4K8YDn79FH-EDEyEE9AnImDjudl-pR68cVb72_gt_8kD47EX02vp-iviawxlCXsmi9SWl9dgZ1C03YuwxTOLXpbE2JoIEtzO4uDKILADsxX3PgcakdkJjPOKLujZ4QVQmCZf3QvRlo3rsp7p4CltRhr7ExdSbjeFO3B5wLNRMhL5wxA8K13vOS6jqveagMe4EkTAgxXKforPws",
    defaultCover:
      "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=2000&q=80",
  },
];

const PRESET_COVERS = [
  {
    label: "Jardín Nupcial",
    url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=80",
  },
  {
    label: "Dulce Espera",
    url: "https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=2000&q=80",
  },
  {
    label: "Brindis de Gala",
    url: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=2000&q=80",
  },
  {
    label: "Mesa Editorial",
    url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=2000&q=80",
  },
];

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function CrearEventoForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paramType = searchParams.get("tipo") as EventData["type"] | null;
  const matchedInitialCard =
    CELEBRATION_CARDS.find((c) => c.type === paramType) || CELEBRATION_CARDS[0];

  const { createEvent } = useAuth();

  const [type, setType] = useState<EventData["type"]>(matchedInitialCard.type);
  const [hasSelectedType, setHasSelectedType] = useState<boolean>(Boolean(paramType));
  const [hasCustomCover, setHasCustomCover] = useState<boolean>(false);

  const [title, setTitle] = useState("");
  const [hostNames, setHostNames] = useState("");
  const [coHosts, setCoHosts] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("18:00");
  const [locationName, setLocationName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("Ciudad de México");
  const [dressCode, setDressCode] = useState("Rigurosa Etiqueta / Formal");
  const [story, setStory] = useState("");
  const [coverImage, setCoverImage] = useState(matchedInitialCard.defaultCover);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [carouselAnnouncement, setCarouselAnnouncement] = useState("");

  const trackRef = useRef<HTMLDivElement>(null);
  const formSectionRef = useRef<HTMLElement>(null);
  const heroSectionRef = useRef<HTMLElement>(null);

  const selectedCard =
    CELEBRATION_CARDS.find((c) => c.type === type) || CELEBRATION_CARDS[0];

  // Announce settled slide position for screen readers without spamming during momentum scroll
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let fallbackTimer: ReturnType<typeof setTimeout> | undefined;

    const announceVisibleCard = () => {
      const firstSlide = track.firstElementChild as HTMLElement | null;
      if (!firstSlide) return;
      const step = firstSlide.offsetHeight + 16;
      if (step <= 0) return;
      const idx = Math.min(
        CELEBRATION_CARDS.length - 1,
        Math.max(0, Math.round(track.scrollTop / step))
      );
      const card = CELEBRATION_CARDS[idx];
      if (card) {
        setCarouselAnnouncement(
          `Mostrando ${card.title}, ${idx + 1} de ${CELEBRATION_CARDS.length}`
        );
      }
    };

    const handleScroll = () => {
      clearTimeout(fallbackTimer);
      fallbackTimer = setTimeout(announceVisibleCard, 180);
    };

    track.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      clearTimeout(fallbackTimer);
      track.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollCarousel = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const firstSlide = track.firstElementChild as HTMLElement | null;
    const step = firstSlide ? firstSlide.offsetHeight + 16 : 260;
    track.scrollBy({
      top: direction * step,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  const handleCardSelect = (card: CelebrationCardItem) => {
    setType(card.type);
    if (!hasCustomCover) {
      setCoverImage(card.defaultCover);
    }
    setHasSelectedType(true);

    requestAnimationFrame(() => {
      setTimeout(() => {
        formSectionRef.current?.scrollIntoView({
          behavior: prefersReducedMotion() ? "auto" : "smooth",
          block: "start",
        });
      }, 60);
    });
  };

  const scrollBackToHero = () => {
    heroSectionRef.current?.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start",
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const newEvent = await createEvent({
        title: title || `${type} de ${hostNames || "Nuestra Celebración"}`,
        type,
        hostNames: hostNames || "Anfitriones",
        coHosts,
        date: date || "Próximamente",
        time: time ? `${time} hrs` : "18:00 hrs",
        locationName: locationName || "Lugar del Evento",
        address,
        city,
        dressCode,
        story:
          story ||
          "Esperamos contar con tu valiosa presencia para celebrar este día tan especial.",
        coverImage,
      });

      router.push(`/evento/${newEvent.slug}/configuracion`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClassName =
    "w-full min-h-[48px] px-4 py-3 rounded-xl border border-muted-border bg-marfil/60 focus:bg-white focus:border-primary focus-visible:ring-2 focus-visible:ring-primary/25 text-ink-black text-base outline-none transition-all";

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface relative overflow-x-hidden">
      {/* Floating Editorial Frame in ConAmor Vino */}
      <div className="editorial-frame-overlay" aria-hidden="true" />

      <Navbar />

      <main className="flex-1">
        {/* Immersive Hero Section — Stitch "pagina-crear evento" with ConAmor Branding */}
        <section
          ref={heroSectionRef}
          aria-labelledby="crear-evento-hero-title"
          className="relative min-h-[100dvh] flex items-center overflow-hidden pt-28 pb-10 md:pt-32 md:pb-12"
        >
          {/* Sun-drenched Garden Reception Photography + Subtle Contrast Vignette */}
          <div className="absolute inset-0 z-0">
            <img
              src={HERO_BG_IMAGE}
              alt="Recepción de celebración al aire libre en jardín floral iluminado por el sol"
              className="w-full h-full object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-negro-profundo/50 via-negro-profundo/20 to-negro-profundo/30"
              aria-hidden="true"
            />
          </div>

          {/* Subtle Inner Amarillo Editorial Frame */}
          <div
            className="absolute inset-3 md:inset-5 border-2 border-amarillo/75 rounded-xl pointer-events-none z-10"
            aria-hidden="true"
          />

          <div className="relative z-20 w-full max-w-7xl mx-auto px-5 sm:px-8 md:px-16 flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-12">
            {/* Left Side: Editorial Display Heading */}
            <div className="w-full lg:w-1/2 text-left space-y-6 px-2 sm:px-4">
              <h1
                id="crear-evento-hero-title"
                className="font-serif font-bold text-5xl sm:text-6xl lg:text-[80px] leading-[1.05] tracking-tight text-amarillo drop-shadow-[0_6px_28px_rgba(30,18,20,0.65)]"
              >
                Elige tu
                <br />
                celebración.
              </h1>

              {hasSelectedType ? (
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      formSectionRef.current?.scrollIntoView({
                        behavior: prefersReducedMotion() ? "auto" : "smooth",
                        block: "start",
                      })
                    }
                    className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-primary text-marfil border border-amarillo/60 font-sans text-xs font-bold uppercase tracking-[0.2em] hover:bg-primary-container transition-all shadow-2xl cursor-pointer [touch-action:manipulation]"
                  >
                    <span>Personalizar {selectedCard.title}</span>
                    <span className="material-symbols-outlined text-base">
                      south
                    </span>
                  </button>
                </div>
              ) : null}
            </div>

            {/* Right Side: Vertical Scroll-Snap Carousel showing 3 cards cleanly on desktop */}
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label="Categorías de celebración"
              className="w-full max-w-[520px] lg:max-w-none lg:w-[495px] flex items-center gap-3 sm:gap-4"
            >
              <p className="sr-only" role="status" aria-live="polite">
                {carouselAnnouncement}
              </p>

              {/* Left-side Circular Glass Scroll Controls */}
              <div className="flex flex-col gap-3.5 z-30 shrink-0">
                <button
                  type="button"
                  aria-label="Ver celebraciones anteriores"
                  onClick={() => scrollCarousel(-1)}
                  className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-amarillo/60 bg-negro-profundo/35 backdrop-blur-md text-amarillo hover:bg-amarillo hover:text-primary hover:border-amarillo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amarillo transition-all duration-300 shadow-2xl group/btn cursor-pointer [touch-action:manipulation]"
                >
                  <span className="material-symbols-outlined transition-transform duration-300 group-hover/btn:-translate-y-0.5">
                    expand_less
                  </span>
                </button>
                <button
                  type="button"
                  aria-label="Ver más celebraciones"
                  onClick={() => scrollCarousel(1)}
                  className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-amarillo/60 bg-negro-profundo/35 backdrop-blur-md text-amarillo hover:bg-amarillo hover:text-primary hover:border-amarillo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amarillo transition-all duration-300 shadow-2xl group/btn cursor-pointer [touch-action:manipulation]"
                >
                  <span className="material-symbols-outlined transition-transform duration-300 group-hover/btn:translate-y-0.5">
                    expand_more
                  </span>
                </button>
              </div>

              {/* Vertical Scroll-Snap Track */}
              <div className="relative flex-1 h-[440px] sm:h-[500px] lg:h-[min(780px,calc(100dvh-9.5rem))]">
                {/* Subtle Top Fade */}
                <div
                  className="absolute -top-0.5 left-0 right-2 h-10 bg-gradient-to-b from-marfil/15 to-transparent pointer-events-none z-20 rounded-t-[12px]"
                  aria-hidden="true"
                />

                <div
                  ref={trackRef}
                  className="h-full overflow-y-auto snap-y snap-mandatory [overscroll-behavior-y:contain] flex flex-col gap-4 pr-1.5"
                >
                  {CELEBRATION_CARDS.map((card, index) => {
                    const isSelected = hasSelectedType && type === card.type;
                    return (
                      <div
                        key={card.type}
                        role="group"
                        aria-roledescription="slide"
                        aria-label={`${index + 1} de ${CELEBRATION_CARDS.length}`}
                        className="snap-start shrink-0 w-full h-[205px] sm:h-[235px] lg:h-[calc((min(780px,100dvh-9.5rem)-2rem)/3)] min-h-[195px]"
                      >
                        <button
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => handleCardSelect(card)}
                          className={`group relative w-full h-full block text-left overflow-hidden rounded-[12px] border transition-all duration-500 hover:scale-[1.01] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amarillo shadow-2xl cursor-pointer [touch-action:manipulation] ${
                            isSelected
                              ? "border-amarillo ring-2 ring-amarillo/80"
                              : "border-white/25"
                          }`}
                        >
                          <img
                            src={card.cardImage}
                            alt={card.title}
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />

                          {/* Active Selection Badge (non-color indicator) */}
                          {isSelected ? (
                            <span className="absolute top-6 right-6 z-20 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary text-marfil border border-amarillo font-sans text-[10px] font-bold uppercase tracking-[0.2em] shadow-2xl">
                              <span className="material-symbols-outlined text-xs">
                                check
                              </span>
                              <span>Seleccionado</span>
                            </span>
                          ) : null}

                          {/* Frosted Caption Overlay */}
                          <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 backdrop-blur-[4px] bg-gradient-to-t from-black/60 via-black/35 to-black/20">
                            <h2 className="font-serif text-2xl sm:text-3xl text-amarillo mb-1 drop-shadow">
                              {card.title}
                            </h2>
                            <p className="font-sans text-[11px] text-amarillo/90 uppercase tracking-[0.2em] font-medium">
                              {card.subtitle}
                            </p>
                          </div>

                          {/* Inner Amarillo Editorial Frame */}
                          <div
                            className={`absolute inset-3.5 rounded-[10px] pointer-events-none z-10 transition-all ${
                              isSelected
                                ? "border-[2.5px] border-amarillo"
                                : "border-2 border-amarillo/90"
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Subtle Bottom Fade */}
                <div
                  className="absolute -bottom-0.5 left-0 right-2 h-10 bg-gradient-to-t from-marfil/15 to-transparent pointer-events-none z-20 rounded-b-[12px]"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Progressive Editorial Event Details Section — Revealed upon selecting a Celebration Card */}
        {hasSelectedType ? (
          <section
            id="configurar-celebracion"
            ref={formSectionRef}
            aria-labelledby="configurar-celebracion-heading"
            className="scroll-mt-24 py-20 md:py-28 px-5 sm:px-8 md:px-12 bg-background border-t border-muted-border"
          >
            <div className="max-w-4xl mx-auto space-y-12">
              {/* Editorial Section Header */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-6 border-b border-muted-border">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amarillo/45 border border-amarillo text-ink-black font-sans text-[11px] font-bold uppercase tracking-[0.25em]">
                    <span className="material-symbols-outlined text-sm text-primary">
                      auto_awesome
                    </span>
                    <span>{selectedCard.title}</span>
                  </div>
                  <h2
                    id="configurar-celebracion-heading"
                    className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-ink-black"
                  >
                    Comienza tu historia ConAmor
                    <span className="brand-comma">,</span>
                  </h2>
                  <p className="font-body text-sm sm:text-base text-on-surface-variant max-w-2xl">
                    Completa los datos esenciales para crear el espacio digital de tu celebración. Podrás personalizar colores, tipografías y tu mesa de regalos en el siguiente paso.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={scrollBackToHero}
                  className="self-start sm:self-auto shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white border border-primary/25 text-primary hover:bg-primary hover:text-white font-sans text-[11px] font-bold uppercase tracking-[0.2em] transition-all shadow-2xl cursor-pointer [touch-action:manipulation]"
                >
                  <span className="material-symbols-outlined text-sm">
                    north
                  </span>
                  <span>Cambiar tipo</span>
                </button>
              </div>

              {/* Layered Editorial Form Card */}
              <div className="relative">
                <div className="layered-lines" aria-hidden="true" />
                <form
                  onSubmit={handleSubmit}
                  className="relative bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-muted-border shadow-2xl space-y-12"
                >
                  {/* 1. Datos Principales */}
                  <fieldset className="space-y-6">
                    <legend className="font-serif italic text-2xl sm:text-3xl text-primary mb-2 block">
                      1. ¿A quién celebramos?
                    </legend>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="sm:col-span-2 space-y-2">
                        <label
                          htmlFor="event-title"
                          className="font-sans text-xs font-bold text-ink-black uppercase tracking-[0.18em] block"
                        >
                          Título del Evento *
                        </label>
                        <input
                          id="event-title"
                          name="title"
                          type="text"
                          required
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          placeholder="ej. Nuestra Boda — Sofía & Mateo"
                          className={inputClassName}
                        />
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="event-hosts"
                          className="font-sans text-xs font-bold text-ink-black uppercase tracking-[0.18em] block"
                        >
                          Nombres de los Anfitriones *
                        </label>
                        <input
                          id="event-hosts"
                          name="hostNames"
                          type="text"
                          required
                          value={hostNames}
                          onChange={(e) => setHostNames(e.target.value)}
                          placeholder="ej. Sofía Alcocer & Mateo Delgado"
                          className={inputClassName}
                        />
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="event-cohosts"
                          className="font-sans text-xs font-bold text-ink-black uppercase tracking-[0.18em] block"
                        >
                          Co-Anfitriones o Familia (opcional)
                        </label>
                        <input
                          id="event-cohosts"
                          name="coHosts"
                          type="text"
                          value={coHosts}
                          onChange={(e) => setCoHosts(e.target.value)}
                          placeholder="ej. Fam. Alcocer & Delgado"
                          className={inputClassName}
                        />
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="event-date"
                          className="font-sans text-xs font-bold text-ink-black uppercase tracking-[0.18em] block"
                        >
                          Fecha del Evento *
                        </label>
                        <input
                          id="event-date"
                          name="date"
                          type="text"
                          required
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          placeholder="ej. 14 de Febrero, 2027"
                          className={inputClassName}
                        />
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="event-time"
                          className="font-sans text-xs font-bold text-ink-black uppercase tracking-[0.18em] block"
                        >
                          Hora de Inicio *
                        </label>
                        <input
                          id="event-time"
                          name="time"
                          type="time"
                          required
                          value={time}
                          onChange={(e) => setTime(e.target.value)}
                          className={inputClassName}
                        />
                      </div>
                    </div>
                  </fieldset>

                  {/* 2. Ubicación y Detalles */}
                  <fieldset className="space-y-6 pt-10 border-t border-muted-border">
                    <legend className="font-serif italic text-2xl sm:text-3xl text-primary mb-2 block">
                      2. ¿Dónde y cómo será?
                    </legend>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label
                          htmlFor="event-location"
                          className="font-sans text-xs font-bold text-ink-black uppercase tracking-[0.18em] block"
                        >
                          Nombre del Lugar o Salón *
                        </label>
                        <input
                          id="event-location"
                          name="locationName"
                          type="text"
                          required
                          value={locationName}
                          onChange={(e) => setLocationName(e.target.value)}
                          placeholder="ej. Hacienda San José Lavista"
                          className={inputClassName}
                        />
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="event-city"
                          className="font-sans text-xs font-bold text-ink-black uppercase tracking-[0.18em] block"
                        >
                          Ciudad y Estado *
                        </label>
                        <input
                          id="event-city"
                          name="city"
                          type="text"
                          required
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="ej. San Miguel de Allende, GTO"
                          className={inputClassName}
                        />
                      </div>

                      <div className="sm:col-span-2 space-y-2">
                        <label
                          htmlFor="event-address"
                          className="font-sans text-xs font-bold text-ink-black uppercase tracking-[0.18em] block"
                        >
                          Dirección Completa
                        </label>
                        <input
                          id="event-address"
                          name="address"
                          type="text"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="ej. Carretera San Miguel - Dolores Km 10"
                          className={inputClassName}
                        />
                      </div>

                      <div className="sm:col-span-2 space-y-2">
                        <label
                          htmlFor="event-dresscode"
                          className="font-sans text-xs font-bold text-ink-black uppercase tracking-[0.18em] block"
                        >
                          Código de Vestimenta (Dress Code)
                        </label>
                        <input
                          id="event-dresscode"
                          name="dressCode"
                          type="text"
                          value={dressCode}
                          onChange={(e) => setDressCode(e.target.value)}
                          placeholder="ej. Rigurosa Etiqueta / Black Tie (Evitar blanco)"
                          className={inputClassName}
                        />
                      </div>

                      <div className="sm:col-span-2 space-y-2">
                        <label
                          htmlFor="event-story"
                          className="font-sans text-xs font-bold text-ink-black uppercase tracking-[0.18em] block"
                        >
                          Dedicatoria o Historia para tus invitados
                        </label>
                        <textarea
                          id="event-story"
                          name="story"
                          rows={4}
                          value={story}
                          onChange={(e) => setStory(e.target.value)}
                          placeholder="Escribe unas palabras cálidas dando la bienvenida a tus invitados..."
                          className={`${inputClassName} italic`}
                        />
                      </div>
                    </div>
                  </fieldset>

                  {/* 3. Portada del Evento con Cloudinary */}
                  <fieldset className="space-y-5 pt-10 border-t border-muted-border">
                    <legend className="font-serif italic text-2xl sm:text-3xl text-primary mb-2 block">
                      3. Fotografía de Portada
                    </legend>

                    <ImageUploadDropzone
                      value={coverImage}
                      onChange={(url) => {
                        if (url) {
                          setHasCustomCover(true);
                          setCoverImage(url);
                        } else {
                          setHasCustomCover(false);
                          setCoverImage(selectedCard.defaultCover);
                        }
                      }}
                      folder="events"
                      label=""
                      helperText="Sube la fotografía principal de tu evento o elige una portada curada (JPG, PNG o WebP, máx. 10 MB)"
                      aspectRatio="video"
                    />

                    <div className="space-y-2.5">
                      <span className="font-sans text-[11px] uppercase tracking-[0.18em] font-semibold text-on-surface-variant block">
                        O selecciona una portada editorial predeterminada:
                      </span>
                      <div className="flex flex-wrap gap-3">
                        {PRESET_COVERS.map((preset) => {
                          const isCurrentCover = coverImage === preset.url;
                          return (
                            <button
                              type="button"
                              key={preset.url}
                              aria-label={`Elegir portada ${preset.label}`}
                              aria-pressed={isCurrentCover}
                              onClick={() => {
                                setHasCustomCover(true);
                                setCoverImage(preset.url);
                              }}
                              className={`relative w-20 h-16 rounded-xl overflow-hidden border-2 transition-all shadow-2xl cursor-pointer [touch-action:manipulation] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                                isCurrentCover
                                  ? "border-primary scale-105 ring-2 ring-primary/30"
                                  : "border-muted-border opacity-80 hover:opacity-100"
                              }`}
                            >
                              <img
                                src={preset.url}
                                alt={preset.label}
                                className="w-full h-full object-cover"
                              />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </fieldset>

                  {/* Submit Action */}
                  <div className="pt-8 border-t border-muted-border flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="font-sans text-xs text-on-surface-variant">
                      Tu evento se guardará de inmediato y podrás personalizar tu mesa de regalos digital.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto min-h-[52px] px-10 py-4 rounded-full bg-primary text-white font-sans text-xs uppercase tracking-[0.25em] font-bold hover:bg-primary-container transition-all shadow-2xl active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3 cursor-pointer [touch-action:manipulation]"
                    >
                      <span>
                        {isSubmitting
                          ? "Creando sitio..."
                          : "Guardar & Configurar Evento"}
                      </span>
                      <span className="material-symbols-outlined text-base">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </section>
        ) : null}
      </main>

      <Footer />
    </div>
  );
}

export default function CrearEventoPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <CrearEventoForm />
    </Suspense>
  );
}
