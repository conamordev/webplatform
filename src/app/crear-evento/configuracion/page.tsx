"use client";

import React, { Suspense, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { EventData, useAuth } from "@/lib/auth-context";
import EventBuilderSidebar from "@/components/event-builder/EventBuilderSidebar";
import HostsPermissionsTab from "@/components/event-builder/HostsPermissionsTab";
import WebDetailsTab from "@/components/event-builder/WebDetailsTab";
import GiftListTab from "@/components/event-builder/GiftListTab";
import EventLivePreview from "@/components/event-builder/EventLivePreview";
import {
  BuilderTab,
  CELEBRATION_OPTIONS,
  COLOR_PALETTES,
  DEFAULT_DRESS_CODE_IMAGE,
  DEFAULT_GIFT_IMAGE,
  DEFAULT_MAP_IMAGE,
  EventDraft,
  FONT_OPTIONS,
  formatIsoDateToSpanish,
  resolveInitialType,
} from "@/components/event-builder/types";

const DECORATIVE_IMAGE =
  "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1400&q=85";

const TAB_TITLES: Record<BuilderTab, string> = {
  info: "Información del evento",
  hosts: "Anfitriones y permisos",
  "web-details": "Detalle del evento",
  gifts: "Lista de regalos",
};

function ConfiguracionEventoContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { createEvent, isLoggedIn, user, logout } = useAuth();

  const initialType = resolveInitialType(searchParams.get("tipo"));
  const initialConfig =
    CELEBRATION_OPTIONS.find((o) => o.type === initialType) ||
    CELEBRATION_OPTIONS[0];

  const [activeTab, setActiveTab] = useState<BuilderTab>("info");
  const [showPreview, setShowPreview] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [savedNotice, setSavedNotice] = useState("Cambios guardados");
  const [hasCustomDisplayTitle, setHasCustomDisplayTitle] = useState(false);

  const dateInputRef = useRef<HTMLInputElement>(null);
  const timeInputRef = useRef<HTMLInputElement>(null);

  const [draft, setDraft] = useState<EventDraft>(() => ({
    type: initialType,
    displayTitle: initialType === "Boda" ? "Erika & José Luis" : initialConfig.label,
    city: "León, Guanajuato",
    locationName: "Hacienda Santa Clara",
    address: "Avenida 10 de julio y calle primera.",
    addressReference: "Presiona el mapa para obtener indicaciones exactas.",
    date: "2026-05-30",
    time: "18:00",
    noDateYet: false,
    role1: initialConfig.defaultRole1,
    person1: initialType === "Boda" ? "José Luis" : "",
    isPerson1Me: true,
    role2: initialConfig.defaultRole2,
    person2: initialType === "Boda" ? "Erika" : "",
    isPerson2Me: false,
    coverImage: initialConfig.defaultCover,
    mapImage: DEFAULT_MAP_IMAGE,
    dressCodeType: "Elegante",
    dressCodeNotes:
      "Aquí puedes colocar cómo quieres que vayan vestidos tus invitados para que el estilo sea coherente.",
    dressCodeImage: DEFAULT_DRESS_CODE_IMAGE,
    story:
      "Nos complace enormemente invitarles a ser testigos de nuestra celebración. Este día marca el comienzo de una nueva aventura, rodeados de la elegancia y el cariño de quienes más apreciamos.",
    paletteId: "vino",
    fontId: "serif",
    commissionPayer: "hosts",
    hosts: [
      {
        id: "host_owner",
        name: `${user.name} ${user.lastName}`.trim() || "Anfitrión Principal",
        email: user.email || "anfitrion@conamor.mx",
        role: "Propietario / Host",
        permission: "Acceso Total",
        isOwner: true,
      },
      {
        id: "host_cohost",
        name: "José Luis Madrazo",
        email: "joseluis@example.com",
        role: "Co-host",
        permission: "Editar / Gestionar",
      },
    ],
    gifts: [
      {
        id: "gift_initial_1",
        title: "Set de Maletas",
        description: "Set de equipaje editorial para nuestro próximo viaje.",
        category: "Experiencias",
        targetPrice: 4500,
        currentAmount: 0,
        isFreeAmount: false,
        image: DEFAULT_GIFT_IMAGE,
      },
    ],
  }));

  const currentConfig = useMemo(
    () =>
      CELEBRATION_OPTIONS.find((o) => o.type === draft.type) ||
      CELEBRATION_OPTIONS[0],
    [draft.type]
  );

  const updateDraft = (partial: Partial<EventDraft>) => {
    setDraft((prev) => {
      const next = { ...prev, ...partial };
      // If user edited displayTitle explicitly inside Web Details, respect it
      if (partial.displayTitle !== undefined) {
        setHasCustomDisplayTitle(true);
      }
      // If protagonists changed and no custom display title override was set, sync displayTitle
      if (
        !hasCustomDisplayTitle &&
        (partial.person1 !== undefined || partial.person2 !== undefined)
      ) {
        const names = [next.person1.trim(), next.person2.trim()].filter(
          Boolean
        );
        if (names.length > 0) {
          next.displayTitle = names.join(" & ");
        }
      }
      return next;
    });
    setSavedNotice("Cambios guardados");
  };

  const handleTypeChange = (nextType: EventData["type"]) => {
    const nextCfg =
      CELEBRATION_OPTIONS.find((o) => o.type === nextType) ||
      CELEBRATION_OPTIONS[0];
    setDraft((prev) => ({
      ...prev,
      type: nextType,
      role1: nextCfg.defaultRole1,
      role2: nextCfg.defaultRole2,
      coverImage: nextCfg.defaultCover,
      displayTitle: hasCustomDisplayTitle
        ? prev.displayTitle
        : [prev.person1.trim(), prev.person2.trim()].filter(Boolean).join(" & ") ||
          nextCfg.label,
    }));
    setSavedNotice("Cambios guardados");
  };

  const goToTab = (tab: BuilderTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePublishEvent = async () => {
    setIsPublishing(true);
    setSavedNotice("Guardando evento...");

    const names = [draft.person1.trim(), draft.person2.trim()].filter(Boolean);
    const hostNames =
      names.length > 0 ? names.join(" & ") : draft.displayTitle;
    const coHosts = draft.hosts
      .filter((h) => !h.isOwner)
      .map((h) => `${h.name} (${h.role})`)
      .join(", ");

    const palette =
      COLOR_PALETTES.find((p) => p.id === draft.paletteId) || COLOR_PALETTES[0];
    const font =
      FONT_OPTIONS.find((f) => f.id === draft.fontId) || FONT_OPTIONS[0];

    const newEvent = await createEvent({
      title: draft.displayTitle || `${draft.type} de ${hostNames}`,
      type: draft.type,
      hostNames,
      coHosts,
      date: draft.noDateYet
        ? "Fecha por definir"
        : draft.date
          ? formatIsoDateToSpanish(draft.date)
          : "Fecha por definir",
      time: draft.time ? `${draft.time} hrs` : "18:00 hrs",
      countdownTargetDate:
        !draft.noDateYet && draft.date
          ? `${draft.date}T${draft.time || "18:00"}:00`
          : undefined,
      locationName: draft.locationName.trim() || "Lugar por definir",
      address: draft.address.trim(),
      city: draft.city.trim() || "México",
      coverImage: draft.coverImage,
      mapImage: draft.mapImage,
      dressCode: draft.dressCodeType,
      dressCodeImage: draft.dressCodeImage,
      story: draft.story,
      primaryColor: palette.primary,
      typography: font.typographyName,
      gifts: draft.gifts,
    });

    setIsPublishing(false);
    router.push(`/evento/${newEvent.slug}/configuracion`);
  };

  if (showPreview) {
    return (
      <EventLivePreview
        draft={draft}
        initialView={activeTab === "gifts" ? "regalos" : "evento"}
        onClose={() => setShowPreview(false)}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface font-body overflow-x-hidden selection:bg-primary selection:text-white">
      <Navbar />

      <EventBuilderSidebar
        activeTab={activeTab}
        onSelectTab={goToTab}
        paletteId={draft.paletteId}
        onSelectPalette={(paletteId) => updateDraft({ paletteId })}
        fontId={draft.fontId}
        onSelectFont={(fontId) => updateDraft({ fontId })}
        onShareEvent={handlePublishEvent}
        isSharing={isPublishing}
        isLoggedIn={isLoggedIn}
        onLogout={() => logout()}
      />

      {/* Main Content Canvas */}
      <main className="flex-1 md:ml-64 min-h-screen px-5 sm:px-8 md:px-12 pb-20 pt-6 md:pt-40">
        {/* Shared Editorial Header */}
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-16 border-b border-muted-border pb-6 md:pb-8">
          <div>
            <Link
              href={isLoggedIn ? "/perfil?tab=eventos" : "/crear-evento"}
              className="inline-flex items-center gap-1 text-primary hover:underline font-sans text-xs uppercase tracking-widest font-semibold mb-3"
            >
              <span className="material-symbols-outlined text-lg">
                chevron_left
              </span>
              <span>Mis eventos</span>
            </Link>
            <div className="flex items-center gap-4">
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-primary italic">
                {TAB_TITLES[activeTab]}
              </h1>
              <Link
                href="/ayuda"
                title="Centro de ayuda"
                className="material-symbols-outlined text-primary opacity-50 hover:opacity-100 transition-opacity"
              >
                help
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-2 text-on-surface-variant font-sans text-xs italic">
              <span
                className="material-symbols-outlined text-accent-gold"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                check_circle
              </span>
              <span>{savedNotice}</span>
            </div>

            <button
              type="button"
              onClick={() => setShowPreview(true)}
              className="bg-durazno/50 text-primary font-sans text-xs font-bold uppercase tracking-widest px-6 py-3 flex items-center gap-2 hover:bg-primary hover:text-white transition-all active:scale-95 shadow-sm rounded-xl cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">
                visibility
              </span>
              <span>Vista previa</span>
            </button>
          </div>
        </header>

        {/* Active Tab View */}
        <div className="max-w-6xl mx-auto">
          {activeTab === "info" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                goToTab("hosts");
              }}
              className="space-y-20 md:space-y-24"
            >
              {/* Celebration Type Section */}
              <section className="relative z-10 scroll-mt-32" id="section-info">
                <div className="layered-lines" />
                <div className="bg-white/85 backdrop-blur-sm p-8 sm:p-12 border border-muted-border rounded-xl relative overflow-hidden shadow-2xl">
                  <div className="floating-gold-frame" />
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 relative z-10">
                    <div className="md:col-span-5 flex flex-col justify-center">
                      <p className="font-sans text-xs font-semibold uppercase text-accent-gold tracking-[0.2em] mb-4">
                        La Esencia
                      </p>
                      <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-primary leading-tight mb-4 italic">
                        ¿Qué vamos a celebrar?
                      </h2>
                      <p className="font-body text-sm sm:text-base text-on-surface-variant max-w-sm">
                        Define el tono y el estilo de tu página web y las
                        invitaciones digitales.
                      </p>
                    </div>

                    <div className="md:col-span-7 flex items-center">
                      <div className="w-full relative group">
                        <select
                          value={draft.type}
                          onChange={(e) =>
                            handleTypeChange(
                              e.target.value as EventData["type"]
                            )
                          }
                          aria-label="Tipo de celebración"
                          className="w-full bg-transparent border-b-2 border-accent-gold py-5 sm:py-6 font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-primary appearance-none cursor-pointer focus:border-primary focus:outline-none transition-colors pr-10"
                        >
                          {CELEBRATION_OPTIONS.map((opt) => (
                            <option key={opt.type} value={opt.type}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                        <span className="absolute right-0 top-1/2 -translate-y-1/2 material-symbols-outlined pointer-events-none text-primary text-3xl">
                          expand_more
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Date, Time and Location (Tiered Asymmetrical Layout) */}
              <section className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 items-start">
                {/* Location Block */}
                <div className="relative z-10 order-2 md:order-1">
                  <div className="layered-lines" />
                  <div className="bg-white/85 backdrop-blur-sm p-8 sm:p-10 border border-muted-border rounded-xl relative min-h-[380px] shadow-2xl">
                    <div className="floating-gold-frame" />
                    <div className="relative z-10 space-y-8">
                      <div className="space-y-2">
                        <p className="font-sans text-xs font-semibold uppercase text-accent-gold tracking-[0.2em]">
                          Ubicación
                        </p>
                        <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-primary italic">
                          ¿Dónde será?
                        </h3>
                      </div>

                      <div className="space-y-6 pt-4">
                        <div className="relative">
                          <label className="block font-sans text-xs text-on-surface-variant uppercase tracking-widest mb-2">
                            Ciudad del evento
                          </label>
                          <input
                            type="text"
                            required
                            value={draft.city}
                            onChange={(e) =>
                              updateDraft({ city: e.target.value })
                            }
                            placeholder="Ej. León, Guanajuato"
                            className="w-full bg-transparent border-b border-muted-border pb-2 font-body text-xl sm:text-2xl text-ink-black focus:border-primary focus:outline-none transition-all placeholder:text-on-surface-variant/45"
                          />
                        </div>

                        <div className="relative">
                          <label className="block font-sans text-xs text-on-surface-variant uppercase tracking-widest mb-2">
                            Lugar (Opcional)
                          </label>
                          <input
                            type="text"
                            value={draft.locationName}
                            onChange={(e) =>
                              updateDraft({ locationName: e.target.value })
                            }
                            placeholder="Hacienda San José"
                            className="w-full bg-transparent border-b border-muted-border pb-2 font-body text-lg sm:text-xl text-ink-black focus:border-primary focus:outline-none transition-all placeholder:text-on-surface-variant/45"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Date and Time Block (Offset Height) */}
                <div className="relative z-10 md:mt-12 order-1 md:order-2">
                  <div className="layered-lines" />
                  <div className="bg-white/85 backdrop-blur-sm p-8 sm:p-10 border border-muted-border rounded-xl relative min-h-[420px] shadow-2xl">
                    <div className="floating-gold-frame" />
                    <div className="relative z-10 space-y-8">
                      <div className="space-y-2">
                        <p className="font-sans text-xs font-semibold uppercase text-accent-gold tracking-[0.2em]">
                          El Gran Día
                        </p>
                        <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-primary italic">
                          Fecha y Hora
                        </h3>
                      </div>

                      <div className="grid grid-cols-1 gap-8 pt-4">
                        <div className="relative">
                          <label
                            htmlFor="event-date-input"
                            className="block font-sans text-xs text-on-surface-variant uppercase tracking-widest mb-2"
                          >
                            Fecha
                          </label>
                          <div
                            className={`flex items-center border-b border-muted-border pb-2 focus-within:border-primary transition-all ${
                              draft.noDateYet ? "opacity-45" : ""
                            }`}
                          >
                            <input
                              ref={dateInputRef}
                              id="event-date-input"
                              type="date"
                              required={!draft.noDateYet}
                              disabled={draft.noDateYet}
                              value={draft.noDateYet ? "" : draft.date}
                              onChange={(e) =>
                                updateDraft({ date: e.target.value })
                              }
                              onClick={() => {
                                if (!draft.noDateYet) {
                                  dateInputRef.current?.showPicker?.();
                                }
                              }}
                              className="w-full bg-transparent border-none p-0 font-body text-xl sm:text-2xl text-ink-black focus:outline-none cursor-pointer disabled:cursor-not-allowed [&::-webkit-calendar-picker-indicator]:hidden"
                            />
                            <button
                              type="button"
                              disabled={draft.noDateYet}
                              onClick={() =>
                                dateInputRef.current?.showPicker?.()
                              }
                              aria-label="Abrir calendario"
                              className="text-primary hover:opacity-75 transition-opacity shrink-0 cursor-pointer disabled:cursor-not-allowed"
                            >
                              <span className="material-symbols-outlined text-2xl">
                                calendar_today
                              </span>
                            </button>
                          </div>
                        </div>

                        <div className="relative">
                          <label
                            htmlFor="event-time-input"
                            className="block font-sans text-xs text-on-surface-variant uppercase tracking-widest mb-2"
                          >
                            Hora
                          </label>
                          <div className="flex items-center border-b border-muted-border pb-2 focus-within:border-primary transition-all">
                            <input
                              ref={timeInputRef}
                              id="event-time-input"
                              type="time"
                              required
                              value={draft.time}
                              onChange={(e) =>
                                updateDraft({ time: e.target.value })
                              }
                              onClick={() =>
                                timeInputRef.current?.showPicker?.()
                              }
                              className="w-full bg-transparent border-none p-0 font-body text-xl sm:text-2xl text-ink-black focus:outline-none cursor-pointer [&::-webkit-calendar-picker-indicator]:hidden"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                timeInputRef.current?.showPicker?.()
                              }
                              aria-label="Seleccionar hora"
                              className="text-primary hover:opacity-75 transition-opacity shrink-0 cursor-pointer"
                            >
                              <span className="material-symbols-outlined text-2xl">
                                schedule
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4 py-4 border-t border-muted-border/50">
                        <span className="font-serif text-lg sm:text-xl text-primary italic">
                          Aún no tengo fecha definida
                        </span>
                        <label className="relative inline-flex items-center cursor-pointer shrink-0">
                          <input
                            type="checkbox"
                            checked={draft.noDateYet}
                            onChange={(e) =>
                              updateDraft({ noDateYet: e.target.checked })
                            }
                            className="sr-only peer"
                          />
                          <div className="w-11 h-6 bg-muted-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary" />
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Celebrants Section (The Editorial Duo) */}
              <section
                className="relative z-10 scroll-mt-32"
                id="section-protagonistas"
              >
                <div className="layered-lines" />
                <div className="bg-white/85 backdrop-blur-sm p-8 sm:p-12 border border-muted-border rounded-xl relative overflow-hidden shadow-2xl">
                  <div className="floating-gold-frame" />
                  <div className="relative z-10">
                    <p className="font-sans text-xs font-semibold uppercase text-accent-gold tracking-[0.2em] mb-4 text-center">
                      Los Protagonistas
                    </p>
                    <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-primary text-center italic mb-10 sm:mb-12">
                      ¿A quién celebramos?
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
                      {/* Person 1 */}
                      <div className="space-y-6 p-6 sm:p-8 border border-accent-gold/50 rounded-xl bg-background/40 relative">
                        <div className="absolute -top-3 left-6 bg-white px-3 font-sans text-[11px] font-semibold text-accent-gold uppercase tracking-[0.15em]">
                          Primer Protagonista
                        </div>
                        <div className="space-y-4">
                          <select
                            value={draft.role1}
                            onChange={(e) =>
                              updateDraft({ role1: e.target.value })
                            }
                            aria-label="Rol del primer protagonista"
                            className="w-full bg-transparent border-none font-serif text-2xl sm:text-3xl font-semibold text-primary p-0 focus:outline-none cursor-pointer"
                          >
                            {currentConfig.roleOptions.map((r) => (
                              <option key={r} value={r}>
                                {r}
                              </option>
                            ))}
                          </select>
                          <input
                            type="text"
                            required
                            value={draft.person1}
                            onChange={(e) =>
                              updateDraft({ person1: e.target.value })
                            }
                            placeholder={currentConfig.placeholder1}
                            className="w-full bg-transparent border-b-2 border-muted-border py-2 font-body text-xl sm:text-2xl text-ink-black focus:border-primary focus:outline-none transition-all placeholder:text-on-surface-variant/45"
                          />
                        </div>
                        <div className="flex items-center justify-end gap-3">
                          <span className="font-sans text-xs font-semibold text-primary/70 uppercase tracking-widest">
                            ¡Soy yo!
                          </span>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={draft.isPerson1Me}
                              onChange={(e) =>
                                updateDraft({ isPerson1Me: e.target.checked })
                              }
                              className="sr-only peer"
                            />
                            <div className="w-10 h-5 bg-muted-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary" />
                          </label>
                        </div>
                      </div>

                      {/* Person 2 */}
                      <div className="space-y-6 p-6 sm:p-8 border border-accent-gold/50 rounded-xl bg-background/40 relative">
                        <div className="absolute -top-3 left-6 bg-white px-3 font-sans text-[11px] font-semibold text-accent-gold uppercase tracking-[0.15em]">
                          Segundo Protagonista
                        </div>
                        <div className="space-y-4">
                          <select
                            value={draft.role2}
                            onChange={(e) =>
                              updateDraft({ role2: e.target.value })
                            }
                            aria-label="Rol del segundo protagonista"
                            className="w-full bg-transparent border-none font-serif text-2xl sm:text-3xl font-semibold text-primary p-0 focus:outline-none cursor-pointer"
                          >
                            {currentConfig.roleOptions.map((r) => (
                              <option key={r} value={r}>
                                {r}
                              </option>
                            ))}
                          </select>
                          <input
                            type="text"
                            value={draft.person2}
                            onChange={(e) =>
                              updateDraft({ person2: e.target.value })
                            }
                            placeholder={currentConfig.placeholder2}
                            className="w-full bg-transparent border-b-2 border-muted-border py-2 font-body text-xl sm:text-2xl text-ink-black focus:border-primary focus:outline-none transition-all placeholder:text-on-surface-variant/45"
                          />
                        </div>
                        <div className="flex items-center justify-end gap-3">
                          <span className="font-sans text-xs font-semibold text-primary/70 uppercase tracking-widest">
                            ¡Soy yo!
                          </span>
                          <label className="relative inline-flex items-center cursor-pointer">
                            <input
                              type="checkbox"
                              checked={draft.isPerson2Me}
                              onChange={(e) =>
                                updateDraft({ isPerson2Me: e.target.checked })
                              }
                              className="sr-only peer"
                            />
                            <div className="w-10 h-5 bg-muted-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary" />
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Next Action CTA */}
              <div className="flex justify-center">
                <button
                  type="submit"
                  className="bg-primary text-white px-12 py-4 rounded-full font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] shadow-2xl hover:bg-primary-container transition-all duration-300 flex items-center gap-2 group cursor-pointer"
                >
                  <span>Siguiente</span>
                  <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">
                    chevron_right
                  </span>
                </button>
              </div>

              {/* Notification Banner */}
              <section className="max-w-4xl mx-auto">
                <div className="bg-primary/5 p-6 sm:p-8 border-l-4 border-primary rounded-r-xl flex items-start gap-5 sm:gap-6 italic">
                  <span className="material-symbols-outlined text-primary text-3xl mt-0.5 shrink-0">
                    campaign
                  </span>
                  <p className="font-body text-sm sm:text-base text-on-surface leading-relaxed">
                    Una vez publicada la web de tu evento, sólo podrás cambiar
                    la fecha dos veces para garantizar la validez de las
                    invitaciones digitales enviadas.
                  </p>
                </div>
              </section>

              {/* Decorative Editorial Showcase */}
              <section className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 py-8">
                <div className="relative z-10 group">
                  <div className="layered-lines group-hover:scale-105 transition-transform duration-700" />
                  <div className="aspect-[16/9] bg-white border border-muted-border overflow-hidden relative rounded-xl shadow-2xl">
                    <img
                      alt="Mesa editorial de celebración"
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale hover:grayscale-0"
                      src={DECORATIVE_IMAGE}
                    />
                    <div className="floating-gold-frame" />
                    <div className="absolute inset-0 bg-primary/10 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                  </div>
                </div>

                <div className="flex flex-col justify-center p-6 sm:p-8 border-y border-muted-border">
                  <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-primary italic mb-6">
                    El arte de celebrar
                  </h3>
                  <p className="font-body text-base sm:text-lg text-on-surface-variant leading-relaxed italic">
                    Cada detalle cuenta una historia. Desde la elección de la
                    tipografía hasta la paleta de colores, Con Amor Eventos te
                    ayuda a curar una experiencia que sea tan única como tu
                    propia historia de amor.
                  </p>
                  <div className="mt-8 flex items-center gap-4">
                    <div className="w-12 h-[1px] bg-accent-gold" />
                    <p className="font-sans text-xs font-semibold text-accent-gold uppercase tracking-[0.2em]">
                      Con Amor Editorial
                    </p>
                  </div>
                </div>
              </section>
            </form>
          )}

          {activeTab === "hosts" && (
            <HostsPermissionsTab
              hosts={draft.hosts}
              onChangeHosts={(hosts) => updateDraft({ hosts })}
              onNext={() => goToTab("web-details")}
            />
          )}

          {activeTab === "web-details" && (
            <WebDetailsTab
              draft={draft}
              onUpdateDraft={updateDraft}
              onNext={() => goToTab("gifts")}
            />
          )}

          {activeTab === "gifts" && (
            <GiftListTab
              commissionPayer={draft.commissionPayer}
              onChangeCommissionPayer={(commissionPayer) =>
                updateDraft({ commissionPayer })
              }
              gifts={draft.gifts}
              onChangeGifts={(gifts) => updateDraft({ gifts })}
              onPublishEvent={handlePublishEvent}
              isPublishing={isPublishing}
            />
          )}
        </div>
      </main>

      {/* Official Footer aligned with Sidebar */}
      <div className="md:ml-64">
        <Footer />
      </div>
    </div>
  );
}

export default function CrearEventoConfiguracionPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <ConfiguracionEventoContent />
    </Suspense>
  );
}
