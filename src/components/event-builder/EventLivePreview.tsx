"use client";

import React, { useEffect, useState } from "react";
import { Gift } from "@/lib/auth-context";
import {
  COLOR_PALETTES,
  EventDraft,
  formatIsoDateToSpanish,
} from "./types";
import { getEventThemeVars, resolveTypographyById } from "@/lib/event-theme";
import PreviewGiftsView from "./PreviewGiftsView";
import PreviewGiftCheckoutView, {
  CheckoutPayload,
} from "./PreviewGiftCheckoutView";
import PreviewRsvpView from "./PreviewRsvpView";
import PreviewDedicatoriasView from "./PreviewDedicatoriasView";

export type PreviewView =
  | "evento"
  | "regalos"
  | "pago"
  | "rsvp"
  | "dedicatorias";

interface EventLivePreviewProps {
  draft: EventDraft;
  initialView?: PreviewView;
  onClose: () => void;
}

export default function EventLivePreview({
  draft,
  initialView = "evento",
  onClose,
}: EventLivePreviewProps) {
  const palette =
    COLOR_PALETTES.find((p) => p.id === draft.paletteId) || COLOR_PALETTES[0];
  const selectedTypo = resolveTypographyById(draft.fontId);
  const { containerStyle, headingStyle } = getEventThemeVars(
    palette.primary,
    selectedTypo.typographyName
  );

  const [activeView, setActiveView] = useState<PreviewView>(initialView);
  const [selectedGift, setSelectedGift] = useState<Gift | null>(null);
  const [checkoutPayload, setCheckoutPayload] =
    useState<CheckoutPayload | null>(null);
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0 });

  useEffect(() => {
    const compute = () => {
      if (draft.noDateYet || !draft.date) {
        setCountdown({ days: 0, hours: 0, minutes: 0 });
        return;
      }
      const target = new Date(
        `${draft.date}T${draft.time || "18:00"}:00`
      ).getTime();
      const diff = Math.max(0, target - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      setCountdown({ days, hours, minutes });
    };

    compute();
    const id = setInterval(compute, 30000);
    return () => clearInterval(id);
  }, [draft.date, draft.time, draft.noDateYet]);

  const switchView = (view: PreviewView) => {
    setSelectedGift(null);
    setCheckoutPayload(null);
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleProceedToCheckout = (payload: CheckoutPayload) => {
    setSelectedGift(payload.gift);
    setCheckoutPayload(payload);
    setActiveView("pago");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const formattedDate = draft.noDateYet
    ? "Fecha por definir"
    : draft.date
      ? formatIsoDateToSpanish(draft.date)
      : "Fecha por definir";

  const headingFontClass =
    draft.fontId === "sans"
      ? "font-sans uppercase"
      : draft.fontId === "italic"
        ? "font-serif italic"
        : "font-serif";

  const nameParts = draft.displayTitle.includes("&")
    ? draft.displayTitle.split("&")
    : null;

  const mapQuery = encodeURIComponent(
    [draft.locationName, draft.address, draft.city].filter(Boolean).join(", ") ||
      "México"
  );

  return (
    <div
      className="min-h-screen flex flex-col bg-background text-on-surface relative overflow-x-hidden"
      style={containerStyle}
    >
      {/* Preview Floating Navbar */}
      <header className="fixed top-4 md:top-6 left-4 md:left-12 right-4 md:right-12 z-[70]">
        <nav
          className="navbar-pill flex justify-between items-center gap-3 w-full px-5 md:px-8 py-3.5 md:py-4 text-white backdrop-blur-md shadow-2xl"
          style={{ backgroundColor: palette.primary }}
        >
          <button
            type="button"
            onClick={() => switchView("evento")}
            className="font-serif text-lg sm:text-2xl font-bold tracking-tight text-accent-gold uppercase truncate cursor-pointer"
          >
            {draft.displayTitle}
          </button>

          <div className="hidden lg:flex gap-8 items-center">
            <button
              type="button"
              onClick={() => switchView("evento")}
              className={`font-sans text-[11px] font-semibold uppercase tracking-widest transition-colors cursor-pointer pb-0.5 ${
                activeView === "evento"
                  ? "text-accent-gold border-b border-accent-gold"
                  : "text-white hover:text-accent-gold"
              }`}
            >
              Evento
            </button>
            <button
              type="button"
              onClick={() => switchView("regalos")}
              className={`font-sans text-[11px] font-semibold uppercase tracking-widest transition-colors cursor-pointer pb-0.5 ${
                activeView === "regalos" || activeView === "pago"
                  ? "text-accent-gold border-b border-accent-gold"
                  : "text-white hover:text-accent-gold"
              }`}
            >
              Mesa de Regalos
            </button>
            <button
              type="button"
              onClick={() => switchView("rsvp")}
              className={`font-sans text-[11px] font-semibold uppercase tracking-widest transition-colors cursor-pointer pb-0.5 ${
                activeView === "rsvp"
                  ? "text-accent-gold border-b border-accent-gold"
                  : "text-white hover:text-accent-gold"
              }`}
            >
              Confirmar Asistencia
            </button>
            <button
              type="button"
              onClick={() => switchView("dedicatorias")}
              className={`font-sans text-[11px] font-semibold uppercase tracking-widest transition-colors cursor-pointer pb-0.5 ${
                activeView === "dedicatorias"
                  ? "text-accent-gold border-b border-accent-gold"
                  : "text-white hover:text-accent-gold"
              }`}
            >
              Dedicatorias
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="bg-white/15 hover:bg-white/25 text-white px-4 py-2 rounded-full text-[11px] font-sans font-semibold uppercase tracking-widest transition-all flex items-center gap-2 shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">
              arrow_back
            </span>
            <span className="hidden sm:inline">Volver al editor</span>
            <span className="sm:hidden">Volver</span>
          </button>
        </nav>

        {/* Mobile Preview Sub-navigation */}
        <div className="lg:hidden mt-2 flex flex-wrap justify-center gap-2">
          {[
            { id: "evento" as PreviewView, label: "Evento" },
            { id: "regalos" as PreviewView, label: "Regalos" },
            { id: "rsvp" as PreviewView, label: "RSVP" },
            { id: "dedicatorias" as PreviewView, label: "Dedicatorias" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => switchView(tab.id)}
              className={`px-4 py-1.5 rounded-full text-[10px] font-sans font-semibold uppercase tracking-widest shadow-md cursor-pointer transition-all ${
                activeView === tab.id
                  ? "bg-accent-gold text-ink-black"
                  : "bg-white/90 text-primary"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      <main className="flex-1">
        {activeView === "evento" && (
          <>
            {/* Hero Section */}
            <section
              id="preview-evento"
              className="relative h-[95vh] w-full overflow-hidden"
            >
              <img
                alt={draft.displayTitle}
                className="w-full h-full object-cover scale-105"
                src={draft.coverImage}
              />
              <div className="absolute inset-0 bg-black/35 flex flex-col items-center justify-center text-center px-4">
                <h1
                  className={`text-white ${headingFontClass} text-5xl sm:text-7xl md:text-[110px] lg:text-[130px] leading-tight mb-3 drop-shadow-2xl`}
                  style={headingStyle}
                >
                  {nameParts ? (
                    <>
                      {nameParts[0].trim()}{" "}
                      <span className="italic font-normal">&amp;</span>{" "}
                      {nameParts.slice(1).join("&").trim()}
                    </>
                  ) : (
                    draft.displayTitle
                  )}
                </h1>
                <p className="text-white font-sans text-xs sm:text-sm uppercase tracking-[0.45em] mt-4 opacity-95 drop-shadow">
                  {formattedDate} • {draft.city}
                </p>
              </div>

              <a
                href="#preview-resumen"
                className="absolute bottom-14 left-1/2 -translate-x-1/2 text-white flex flex-col items-center gap-1.5 animate-bounce z-10"
              >
                <span className="text-xs font-sans uppercase tracking-widest font-semibold">
                  Descubrir
                </span>
                <span className="material-symbols-outlined">expand_more</span>
              </a>
            </section>

            {/* Summary & Countdown */}
            <section
              id="preview-resumen"
              className="max-w-[1280px] mx-auto px-5 sm:px-8 md:px-16 lg:px-20 py-24 md:py-32"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-start">
                {/* Info Grid */}
                <div className="md:col-span-7 space-y-12">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div className="editorial-container p-7 text-center">
                      <div className="layered-lines" />
                      <div className="floating-gold-frame" />
                      <span
                        className="material-symbols-outlined mb-3"
                        style={{ color: palette.primary }}
                      >
                        calendar_today
                      </span>
                      <span className="font-sans text-[11px] font-semibold uppercase tracking-widest text-on-surface-variant block mb-1">
                        Fecha
                      </span>
                      <span
                        className={`${headingFontClass} text-lg sm:text-xl font-semibold`}
                        style={{ color: palette.primary }}
                      >
                        {formattedDate}
                      </span>
                    </div>

                    <div className="editorial-container p-7 text-center">
                      <div className="layered-lines" />
                      <div className="floating-gold-frame" />
                      <span
                        className="material-symbols-outlined mb-3"
                        style={{ color: palette.primary }}
                      >
                        location_on
                      </span>
                      <span className="font-sans text-[11px] font-semibold uppercase tracking-widest text-on-surface-variant block mb-1">
                        Ubicación
                      </span>
                      <span
                        className={`${headingFontClass} text-lg sm:text-xl font-semibold`}
                        style={{ color: palette.primary }}
                      >
                        {draft.city}
                      </span>
                    </div>

                    <div className="editorial-container p-7 text-center">
                      <div className="layered-lines" />
                      <div className="floating-gold-frame" />
                      <span
                        className="material-symbols-outlined mb-3"
                        style={{ color: palette.primary }}
                      >
                        apparel
                      </span>
                      <span className="font-sans text-[11px] font-semibold uppercase tracking-widest text-on-surface-variant block mb-1">
                        Dress Code
                      </span>
                      <span
                        className={`${headingFontClass} text-lg sm:text-xl font-semibold`}
                        style={{ color: palette.primary }}
                      >
                        {draft.dressCodeType}
                      </span>
                    </div>
                  </div>

                  <p className="font-body text-base sm:text-lg text-on-surface-variant leading-relaxed first-letter:text-5xl first-letter:font-serif first-letter:mr-3 first-letter:float-left first-letter:text-primary">
                    {draft.story}
                  </p>
                </div>

                {/* Countdown */}
                <div className="md:col-span-5 flex flex-col justify-center items-center">
                  <div className="editorial-container w-full max-w-[380px] aspect-square flex flex-col items-center justify-center p-10">
                    <div className="layered-lines" />
                    <div className="floating-gold-frame" />
                    <h2 className="font-serif text-accent-gold uppercase tracking-tighter text-lg font-semibold mb-8">
                      Cuenta Regresiva
                    </h2>
                    <div className="flex gap-3 sm:gap-4 mb-8">
                      <div className="text-center">
                        <span
                          className="font-serif text-5xl sm:text-6xl font-bold block leading-none tabular-nums"
                          style={{ color: palette.primary }}
                        >
                          {String(countdown.days).padStart(2, "0")}
                        </span>
                        <span className="text-[11px] font-sans uppercase tracking-widest text-on-surface-variant">
                          Días
                        </span>
                      </div>
                      <span className="font-serif text-5xl sm:text-6xl text-muted-border block leading-none">
                        :
                      </span>
                      <div className="text-center">
                        <span
                          className="font-serif text-5xl sm:text-6xl font-bold block leading-none tabular-nums"
                          style={{ color: palette.primary }}
                        >
                          {String(countdown.hours).padStart(2, "0")}
                        </span>
                        <span className="text-[11px] font-sans uppercase tracking-widest text-on-surface-variant">
                          Hrs
                        </span>
                      </div>
                      <span className="font-serif text-5xl sm:text-6xl text-muted-border block leading-none">
                        :
                      </span>
                      <div className="text-center">
                        <span
                          className="font-serif text-5xl sm:text-6xl font-bold block leading-none tabular-nums"
                          style={{ color: palette.primary }}
                        >
                          {String(countdown.minutes).padStart(2, "0")}
                        </span>
                        <span className="text-[11px] font-sans uppercase tracking-widest text-on-surface-variant">
                          Min
                        </span>
                      </div>
                    </div>
                    <p className="font-sans text-xs italic text-on-surface-variant opacity-75">
                      Cuenta regresiva para nuestro gran día
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Detailed Information */}
            <section className="bg-surface-container-low py-24 md:py-32">
              <div className="max-w-[1280px] mx-auto px-5 sm:px-8 md:px-16 lg:px-20">
                <div className="flex flex-col items-center mb-16 text-center">
                  <p className="text-accent-gold font-sans text-xs font-semibold uppercase tracking-[0.25em] mb-4">
                    Información Esencial
                  </p>
                  <h2
                    className={`${headingFontClass} text-4xl sm:text-5xl font-bold mb-6`}
                    style={{ color: palette.primary }}
                  >
                    Detalles del Evento
                  </h2>
                  <div className="w-24 h-px bg-accent-gold" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                  {/* Map / Location Card */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <span
                        className="material-symbols-outlined text-[32px]"
                        style={{ color: palette.primary }}
                      >
                        map
                      </span>
                      <h3 className="font-serif text-2xl sm:text-3xl font-semibold">
                        Ceremonia y Recepción
                      </h3>
                    </div>
                    <div className="editorial-container h-[480px] sm:h-[520px] overflow-hidden group">
                      <div className="layered-lines" />
                      <div className="floating-gold-frame" />
                      <div className="w-full h-full relative z-10 p-4">
                        <div className="w-full h-full rounded-lg overflow-hidden relative">
                          <img
                            alt="Mapa del evento"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            src={draft.mapImage}
                          />
                          <div
                            className="absolute inset-0 flex items-end p-8 sm:p-10"
                            style={{
                              background: `linear-gradient(to top, ${palette.primary}CC, transparent)`,
                            }}
                          >
                            <div className="text-white">
                              <h4 className="font-serif text-2xl font-semibold mb-2">
                                {draft.locationName || "Sede del Evento"}
                              </h4>
                              <p className="font-sans text-xs sm:text-sm opacity-90 mb-5">
                                {draft.address || draft.city}
                              </p>
                              <a
                                href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 text-xs font-sans uppercase tracking-widest font-bold border border-white/40 px-6 py-2.5 rounded-full hover:bg-white hover:text-primary transition-all"
                              >
                                <span>Cómo llegar</span>
                                <span className="material-symbols-outlined text-sm">
                                  open_in_new
                                </span>
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Dress Code Card */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <span
                        className="material-symbols-outlined text-[32px]"
                        style={{ color: palette.primary }}
                      >
                        styler
                      </span>
                      <h3 className="font-serif text-2xl sm:text-3xl font-semibold">
                        Código de Vestimenta
                      </h3>
                    </div>
                    <div className="editorial-container min-h-[480px] sm:h-[520px]">
                      <div className="layered-lines" />
                      <div className="floating-gold-frame" />
                      <div className="grid grid-cols-1 sm:grid-cols-2 h-full relative z-10 p-4 gap-6">
                        <div className="h-64 sm:h-full rounded-lg overflow-hidden border border-muted-border relative">
                          <img
                            alt="Referencia Dress Code"
                            className="w-full h-full object-cover"
                            src={draft.dressCodeImage}
                          />
                        </div>
                        <div className="flex flex-col justify-center px-4 sm:px-6 text-center sm:text-left">
                          <h4
                            className={`${headingFontClass} italic text-3xl font-bold mb-6`}
                            style={{ color: palette.primary }}
                          >
                            {draft.dressCodeType}
                          </h4>
                          <span className="font-sans text-xs font-semibold uppercase tracking-widest text-accent-gold block mb-2">
                            Indicaciones
                          </span>
                          <p className="font-body text-sm sm:text-base text-on-surface-variant italic leading-relaxed">
                            {draft.dressCodeNotes}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Assist Confirmation */}
            <section
              id="preview-rsvp"
              className="py-24 max-w-[1280px] mx-auto px-5 sm:px-8 md:px-16 text-center"
            >
              <div className="editorial-container p-10 sm:p-16 md:p-20 inline-block w-full max-w-4xl">
                <div className="layered-lines" />
                <div className="floating-gold-frame" />
                <div className="relative z-10">
                  <span
                    className="material-symbols-outlined text-[52px] mb-6"
                    style={{
                      color: palette.primary,
                      fontVariationSettings: "'FILL' 1",
                    }}
                  >
                    favorite
                  </span>
                  <h2
                    className={`${headingFontClass} text-3xl sm:text-4xl font-bold mb-6`}
                    style={{ color: palette.primary }}
                  >
                    Esperamos verles pronto
                  </h2>
                  <p className="font-body text-base sm:text-lg text-on-surface-variant italic mb-10 max-w-2xl mx-auto">
                    &ldquo;Que este día sea el fiel reflejo de la belleza que
                    compartimos juntos y el inicio de una eternidad rodeados de
                    vuestro cariño.&rdquo;
                  </p>
                  <div className="flex flex-wrap gap-4 justify-center">
                    <button
                      type="button"
                      onClick={() => switchView("rsvp")}
                      className="text-white px-10 py-4 font-sans text-xs font-semibold uppercase tracking-widest hover:opacity-90 transition-all shadow-2xl rounded-full cursor-pointer"
                      style={{ backgroundColor: palette.primary }}
                    >
                      Confirmar Asistencia
                    </button>
                    <button
                      type="button"
                      onClick={() => switchView("regalos")}
                      className="px-10 py-4 font-sans text-xs font-semibold uppercase tracking-widest border rounded-full transition-all hover:bg-white cursor-pointer"
                      style={{
                        borderColor: palette.primary,
                        color: palette.primary,
                      }}
                    >
                      Ver Mesa de Regalos
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {activeView === "regalos" && (
          <PreviewGiftsView
            gifts={draft.gifts}
            selectedGift={selectedGift}
            onSelectGift={setSelectedGift}
            onProceedToCheckout={handleProceedToCheckout}
            onGoToEvento={() => switchView("evento")}
            palette={palette}
            fontId={draft.fontId}
          />
        )}

        {activeView === "pago" && checkoutPayload && (
          <PreviewGiftCheckoutView
            checkout={checkoutPayload}
            draft={draft}
            palette={palette}
            fontId={draft.fontId}
            onBackToGifts={() => switchView("regalos")}
            onBackToDetail={() => {
              setCheckoutPayload(null);
              setActiveView("regalos");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />
        )}

        {activeView === "rsvp" && (
          <PreviewRsvpView
            draft={draft}
            palette={palette}
            fontId={draft.fontId}
          />
        )}

        {activeView === "dedicatorias" && (
          <PreviewDedicatoriasView
            draft={draft}
            palette={palette}
            fontId={draft.fontId}
          />
        )}
      </main>

      <footer className="bg-surface-container py-16 px-5 text-center border-t border-muted-border mt-auto">
        <div
          className={`${headingFontClass} text-3xl italic font-semibold mb-4`}
          style={{ color: palette.primary }}
        >
          {draft.displayTitle}
        </div>
        <p className="font-sans text-xs uppercase tracking-widest text-on-surface-variant opacity-75">
          © 2026 ConAmor, Mesa de Regalos Digital.
        </p>
      </footer>
    </div>
  );
}
