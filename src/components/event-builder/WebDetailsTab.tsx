"use client";

import React, { useState } from "react";
import ImageUploadDropzone from "@/components/ui/ImageUploadDropzone";
import {
  COLOR_PALETTES,
  DEFAULT_DRESS_CODE_IMAGE,
  EventDraft,
  FONT_OPTIONS,
} from "./types";
import {
  getEventThemeVars,
  resolvePaletteById,
  resolveTypographyById,
} from "@/lib/event-theme";

interface WebDetailsTabProps {
  draft: EventDraft;
  onUpdateDraft: (partial: Partial<EventDraft>) => void;
  onNext?: () => void;
}

export default function WebDetailsTab({
  draft,
  onUpdateDraft,
  onNext,
}: WebDetailsTabProps) {
  // Independent inline edit toggles for each of the 3 editorial cards
  const [editingHero, setEditingHero] = useState(false);
  const [editingLocation, setEditingLocation] = useState(false);
  const [editingDressCode, setEditingDressCode] = useState(false);

  // Local temporary state while editing so "Cancelar" cleanly reverts
  const [heroTitleDraft, setHeroTitleDraft] = useState(draft.displayTitle);
  const [heroCoverDraft, setHeroCoverDraft] = useState(draft.coverImage);

  const [addressDraft, setAddressDraft] = useState(draft.address);
  const [referenceDraft, setReferenceDraft] = useState(draft.addressReference);

  const [dressTypeDraft, setDressTypeDraft] = useState(draft.dressCodeType);
  const [dressNotesDraft, setDressNotesDraft] = useState(draft.dressCodeNotes);
  const [dressImgDraft, setDressImgDraft] = useState(draft.dressCodeImage);

  const openHeroEdit = () => {
    setHeroTitleDraft(draft.displayTitle);
    setHeroCoverDraft(draft.coverImage);
    setEditingHero(true);
  };

  const saveHero = () => {
    onUpdateDraft({
      displayTitle: heroTitleDraft.trim() || draft.displayTitle,
      coverImage: heroCoverDraft || draft.coverImage,
    });
    setEditingHero(false);
  };

  const openLocationEdit = () => {
    setAddressDraft(draft.address);
    setReferenceDraft(draft.addressReference);
    setEditingLocation(true);
  };

  const saveLocation = () => {
    onUpdateDraft({
      address: addressDraft.trim(),
      addressReference: referenceDraft.trim(),
    });
    setEditingLocation(false);
  };

  const openDressCodeEdit = () => {
    setDressTypeDraft(draft.dressCodeType);
    setDressNotesDraft(draft.dressCodeNotes);
    setDressImgDraft(draft.dressCodeImage);
    setEditingDressCode(true);
  };

  const saveDressCode = () => {
    onUpdateDraft({
      dressCodeType: dressTypeDraft,
      dressCodeNotes: dressNotesDraft.trim(),
      dressCodeImage: dressImgDraft || DEFAULT_DRESS_CODE_IMAGE,
    });
    setEditingDressCode(false);
  };

  const mapQuery = encodeURIComponent(
    [draft.locationName, draft.address, draft.city].filter(Boolean).join(", ") ||
      "México"
  );

  const selectedPalette = resolvePaletteById(draft.paletteId);
  const selectedTypo = resolveTypographyById(draft.fontId);
  const { containerStyle, headingStyle } = getEventThemeVars(
    selectedPalette.primary,
    selectedTypo.typographyName
  );

  return (
    <div className="space-y-12" style={containerStyle}>
      {/* Active Style Banner + Quick Controls (especially helpful on mobile & visual feedback on desktop) */}
      <div className="bg-white/90 border border-muted-border rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className="w-5 h-5 rounded-full border border-white shadow-sm shrink-0"
            style={{ backgroundColor: selectedPalette.primary }}
          />
          <span
            className="w-5 h-5 rounded-full border border-white shadow-sm -ml-4 shrink-0"
            style={{ backgroundColor: selectedPalette.accent }}
          />
          <div>
            <p className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">
              Estilo aplicado a tu sitio web
            </p>
            <p className="font-sans text-xs font-semibold text-primary">
              Paleta: {selectedPalette.name} · Tipografía: {selectedTypo.label}
            </p>
          </div>
        </div>

        {/* Inline quick pickers (always accessible on mobile & desktop) */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5">
            {COLOR_PALETTES.map((pal) => {
              const active = draft.paletteId === pal.id;
              return (
                <button
                  key={pal.id}
                  type="button"
                  title={pal.name}
                  onClick={() => onUpdateDraft({ paletteId: pal.id })}
                  className={`w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                    active
                      ? "ring-2 ring-offset-2 ring-primary scale-105"
                      : "opacity-75 hover:opacity-100"
                  }`}
                  style={{ backgroundColor: pal.primary }}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: pal.accent }}
                  />
                </button>
              );
            })}
          </div>

          <div className="h-5 w-px bg-muted-border hidden sm:block" />

          <div className="flex items-center gap-1.5">
            {FONT_OPTIONS.map((font) => {
              const active = draft.fontId === font.id;
              return (
                <button
                  key={font.id}
                  type="button"
                  onClick={() => onUpdateDraft({ fontId: font.id })}
                  className={`px-3 py-1.5 rounded-lg text-[11px] border transition-all cursor-pointer ${
                    active
                      ? "bg-primary text-white border-primary font-semibold shadow-sm"
                      : "bg-white text-on-surface-variant border-muted-border hover:border-primary"
                  }`}
                  style={
                    font.id === "sans"
                      ? { fontFamily: 'var(--font-sans), "Montserrat", sans-serif' }
                      : font.id === "italic"
                        ? {
                            fontFamily:
                              'var(--font-serif), "Playfair Display", Georgia, serif',
                            fontStyle: "italic",
                          }
                        : {
                            fontFamily:
                              'var(--font-serif), "Playfair Display", Georgia, serif',
                          }
                  }
                >
                  {font.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 1. PORTADA PRINCIPAL (View / Edit Mode) */}
      <section className="relative z-10">
        <div className="layered-lines" />
        <div className="bg-white/85 backdrop-blur-sm p-8 sm:p-12 border border-muted-border rounded-xl relative overflow-hidden shadow-2xl">
          {!editingHero ? (
            <>
              <div className="floating-gold-frame" />
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center relative z-10">
                <div className="md:col-span-4 space-y-6 order-2 md:order-1">
                  <div className="space-y-2">
                    <p className="font-sans text-xs font-semibold uppercase text-accent-gold tracking-[0.2em]">
                      Portada Principal
                    </p>
                    <h2
                      className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary leading-tight"
                      style={headingStyle}
                    >
                      {draft.displayTitle}
                    </h2>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={openHeroEdit}
                      className="flex items-center gap-2 bg-primary text-white px-6 py-3 font-sans text-xs font-semibold uppercase tracking-widest hover:bg-primary-container transition-all rounded-xl shadow-lg cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        edit
                      </span>
                      <span>Editar Nombres</span>
                    </button>
                  </div>
                </div>

                <div className="md:col-span-8 order-1 md:order-2">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-xl shadow-xl">
                    <img
                      alt={draft.displayTitle}
                      className="w-full h-full object-cover"
                      src={draft.coverImage}
                    />
                    <div className="floating-gold-frame" />
                    <div className="absolute top-4 right-4 z-30">
                      <button
                        type="button"
                        onClick={openHeroEdit}
                        title="Cambiar imagen o título"
                        className="w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center border border-muted-border text-primary hover:bg-primary hover:text-white transition-colors cursor-pointer shadow-md"
                      >
                        <span className="material-symbols-outlined text-[20px]">
                          edit
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            /* PORTADA: MODO EDICIÓN (Stitch Editor de Contenido) */
            <div className="space-y-8 relative z-10">
              <div className="text-center">
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-primary mb-2">
                  Define tu imagen de portada
                </h2>
                <p className="font-body text-sm sm:text-base text-on-surface-variant">
                  Selecciona la imagen perfecta y el título principal para tu
                  evento:
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                {/* Left: Name Edit */}
                <div className="md:col-span-5 flex flex-col justify-center">
                  <div className="border border-primary/25 rounded-xl p-8 sm:p-10 bg-white shadow-sm relative">
                    <div className="floating-gold-frame" />
                    <input
                      type="text"
                      value={heroTitleDraft}
                      onChange={(e) => setHeroTitleDraft(e.target.value)}
                      placeholder="Erika & José Luis"
                      className="relative z-30 bg-transparent border-none text-center font-serif text-3xl sm:text-4xl text-primary italic w-full focus:outline-none placeholder:text-primary/35"
                    />
                  </div>
                  <div className="bg-primary/5 p-4 rounded-xl flex items-start gap-3 mt-4">
                    <span className="material-symbols-outlined text-primary text-xl shrink-0">
                      info
                    </span>
                    <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
                      Recomendamos subir imágenes en formato horizontal (JPG o
                      PNG).
                    </p>
                  </div>
                </div>

                {/* Right: Upload Zone (Cloudinary) */}
                <div className="md:col-span-7">
                  <div className="relative">
                    <ImageUploadDropzone
                      value={heroCoverDraft}
                      onChange={(url) =>
                        setHeroCoverDraft(url || draft.coverImage)
                      }
                      folder="events"
                      label=""
                      helperText="JPG, PNG o WEBP · Recomendado formato horizontal (16:9)"
                      aspectRatio="banner"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end items-center gap-6 pt-6 border-t border-muted-border">
                <button
                  type="button"
                  onClick={() => setEditingHero(false)}
                  className="text-primary font-sans text-xs font-semibold uppercase tracking-widest underline decoration-accent-gold underline-offset-4 cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={saveHero}
                  className="bg-durazno/50 text-primary font-bold px-8 py-3 rounded-xl flex items-center gap-2 hover:bg-primary hover:text-white transition-all shadow-sm font-sans text-xs uppercase tracking-widest cursor-pointer"
                >
                  <span className="material-symbols-outlined text-lg">
                    check_circle
                  </span>
                  <span>Guardar</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Section Divider */}
      <div className="relative py-4">
        <h3
          className="text-2xl sm:text-3xl font-semibold text-primary bg-background pr-6 inline-block relative z-10"
          style={headingStyle}
        >
          Más detalles del evento
        </h3>
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-primary/20 -z-0" />
      </div>

      {/* 2. UBICACIÓN / DIRECCIÓN (View / Edit Mode) */}
      <section className="relative z-10">
        <div className="layered-lines" />
        <div className="bg-white/85 backdrop-blur-sm p-8 sm:p-12 border border-muted-border rounded-xl relative overflow-hidden shadow-2xl">
          {!editingLocation ? (
            <>
              <div className="floating-gold-frame" />
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center relative z-10">
                <div className="md:col-span-7 space-y-8">
                  <div className="space-y-4">
                    <p className="font-sans text-xs font-semibold uppercase text-accent-gold tracking-[0.2em]">
                      Ubicación del evento
                    </p>
                    <h4
                      className="text-3xl sm:text-4xl font-bold text-primary"
                      style={headingStyle}
                    >
                      Dirección
                    </h4>
                    <p className="font-body text-base sm:text-lg text-on-surface-variant leading-relaxed italic max-w-md">
                      {draft.address ||
                        `${draft.locationName || "Lugar por definir"}, ${draft.city}`}
                      <br />
                      <span className="text-sm opacity-70 not-italic">
                        {draft.addressReference ||
                          "Presiona el mapa para obtener indicaciones exactas."}
                      </span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={openLocationEdit}
                    className="flex items-center gap-2 bg-primary text-white px-6 py-3 font-sans text-xs font-semibold uppercase tracking-widest hover:bg-primary-container transition-all rounded-xl shadow-lg cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      edit
                    </span>
                    <span>Editar Dirección</span>
                  </button>
                </div>

                <div className="md:col-span-5">
                  <div className="aspect-square bg-surface-container overflow-hidden rounded-xl shadow-xl relative flex items-center justify-center">
                    <img
                      alt="Mapa de ubicación"
                      src={draft.mapImage}
                      className="absolute inset-0 w-full h-full object-cover opacity-55"
                    />
                    <span
                      className="material-symbols-outlined text-[64px] text-primary relative z-10 drop-shadow"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      location_on
                    </span>
                    <div className="floating-gold-frame" />
                    <div className="absolute bottom-5 right-5 z-30">
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs uppercase font-sans font-bold text-primary underline bg-white/90 px-3 py-1.5 rounded-lg shadow"
                      >
                        Ver Mapa Completo
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            /* DIRECCIÓN: MODO EDICIÓN */
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start relative z-10">
              <div className="md:col-span-7 space-y-8">
                <div className="space-y-2">
                  <p className="font-sans text-xs font-semibold uppercase text-accent-gold tracking-[0.2em]">
                    Ubicación del evento
                  </p>
                  <h4 className="font-serif text-3xl sm:text-4xl font-bold text-primary italic">
                    Dirección
                  </h4>
                </div>

                <div className="space-y-6">
                  <div className="relative">
                    <input
                      type="text"
                      value={addressDraft}
                      onChange={(e) => setAddressDraft(e.target.value)}
                      placeholder="Busca o escribe la dirección del evento"
                      className="w-full bg-white border border-muted-border rounded-xl p-4 pr-12 text-on-surface font-body focus:border-primary focus:outline-none transition-all shadow-sm"
                    />
                    <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant opacity-60">
                      search
                    </span>
                  </div>

                  <div className="space-y-2">
                    <label className="font-sans text-xs font-semibold text-primary uppercase block tracking-wider">
                      Referencia de la ubicación:
                    </label>
                    <input
                      type="text"
                      value={referenceDraft}
                      onChange={(e) => setReferenceDraft(e.target.value)}
                      placeholder="Ej. Frente al parque principal"
                      className="w-full bg-white border border-muted-border rounded-xl p-4 text-on-surface font-body focus:border-primary focus:outline-none shadow-sm"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-6 pt-4">
                  <button
                    type="button"
                    onClick={saveLocation}
                    className="bg-durazno/50 text-primary font-bold px-8 py-3 rounded-xl flex items-center gap-2 hover:bg-primary hover:text-white transition-all shadow-sm font-sans text-xs uppercase tracking-widest cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-lg">
                      check_circle
                    </span>
                    <span>Guardar</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingLocation(false)}
                    className="text-primary font-sans text-xs font-semibold uppercase tracking-widest underline decoration-accent-gold underline-offset-4 cursor-pointer"
                  >
                    Cancelar
                  </button>
                </div>
              </div>

              <div className="md:col-span-5">
                <div className="aspect-square bg-surface-container overflow-hidden rounded-xl shadow-xl relative flex items-center justify-center">
                  <img
                    alt="Vista previa del mapa"
                    className="w-full h-full object-cover"
                    src={draft.mapImage}
                  />
                  <div className="floating-gold-frame" />
                  <span
                    className="material-symbols-outlined text-[52px] text-primary absolute z-20 drop-shadow"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    location_on
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. CÓDIGO DE VESTIMENTA / DRESS CODE (View / Edit Mode) */}
      <section className="relative z-10">
        <div className="layered-lines" />
        <div className="bg-white/85 backdrop-blur-sm p-8 sm:p-12 border border-muted-border rounded-xl relative overflow-hidden shadow-2xl">
          {!editingDressCode ? (
            <>
              <div className="floating-gold-frame" />
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center relative z-10">
                <div className="md:col-span-7 space-y-8">
                  <div className="space-y-2">
                    <p className="font-sans text-xs font-semibold uppercase text-accent-gold tracking-[0.2em]">
                      Código de Vestimenta
                    </p>
                    <h4
                      className="text-3xl sm:text-4xl font-bold text-primary"
                      style={headingStyle}
                    >
                      Dress Code
                    </h4>
                  </div>

                  <div className="space-y-6 max-w-xl">
                    <div>
                      <p className="font-sans text-xs uppercase text-accent-gold mb-1 tracking-[0.15em] font-semibold">
                        Tipo
                      </p>
                      <p className="font-serif text-2xl font-semibold text-on-surface">
                        {draft.dressCodeType}
                      </p>
                    </div>
                    <div className="pt-5 border-t border-muted-border">
                      <p className="font-sans text-xs uppercase text-accent-gold mb-2 tracking-[0.15em] font-semibold">
                        Notas para invitados
                      </p>
                      <p className="font-body text-base sm:text-lg text-on-surface-variant leading-relaxed italic">
                        {draft.dressCodeNotes}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={openDressCodeEdit}
                    className="flex items-center gap-2 bg-primary text-white px-6 py-3 font-sans text-xs font-semibold uppercase tracking-widest hover:bg-primary-container transition-all rounded-xl shadow-lg cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      edit
                    </span>
                    <span>Editar Estilo</span>
                  </button>
                </div>

                <div className="md:col-span-5">
                  <div className="aspect-[3/4] overflow-hidden rounded-xl shadow-xl relative">
                    <img
                      alt={`Referencia ${draft.dressCodeType}`}
                      className="w-full h-full object-cover"
                      src={draft.dressCodeImage}
                    />
                    <div className="floating-gold-frame" />
                  </div>
                </div>
              </div>
            </>
          ) : (
            /* DRESS CODE: MODO EDICIÓN */
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start relative z-10">
              <div className="md:col-span-7 space-y-8">
                <div className="space-y-2">
                  <p className="font-sans text-xs font-semibold uppercase text-accent-gold tracking-[0.2em]">
                    Código de Vestimenta
                  </p>
                  <h4 className="font-serif text-3xl sm:text-4xl font-bold text-primary italic">
                    Dress Code
                  </h4>
                </div>

                <div className="space-y-6 max-w-xl">
                  <div>
                    <label className="font-sans text-xs font-semibold uppercase text-accent-gold mb-2 tracking-[0.15em] block">
                      Tipo de Vestimenta
                    </label>
                    <select
                      value={dressTypeDraft}
                      onChange={(e) => setDressTypeDraft(e.target.value)}
                      className="w-full bg-white border border-muted-border rounded-xl p-3 text-on-surface focus:border-primary focus:outline-none shadow-sm font-serif text-xl"
                    >
                      <option value="Elegante">Elegante</option>
                      <option value="Etiqueta Rigurosa">Etiqueta Rigurosa</option>
                      <option value="Formal">Formal</option>
                      <option value="Cóctel">Cóctel</option>
                      <option value="Casual Elegante">Casual Elegante</option>
                    </select>
                  </div>

                  <div className="pt-4 border-t border-muted-border">
                    <label className="font-sans text-xs font-semibold uppercase text-accent-gold mb-2 tracking-[0.15em] block">
                      Información adicional
                    </label>
                    <div className="relative">
                      <textarea
                        maxLength={250}
                        value={dressNotesDraft}
                        onChange={(e) => setDressNotesDraft(e.target.value)}
                        placeholder="Aquí puedes colocar cómo quieres que vayan vestidos tus invitados..."
                        className="w-full bg-white border border-muted-border rounded-xl p-4 pb-8 text-on-surface h-36 focus:border-primary focus:outline-none resize-none shadow-sm font-body text-sm sm:text-base"
                      />
                      <span className="absolute bottom-2.5 right-3 font-sans text-xs text-on-surface-variant/60">
                        {dressNotesDraft.length}/250
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-6 pt-2">
                  <button
                    type="button"
                    onClick={saveDressCode}
                    className="bg-durazno/50 text-primary font-bold px-8 py-3 rounded-xl flex items-center gap-2 hover:bg-primary hover:text-white transition-all shadow-sm font-sans text-xs uppercase tracking-widest cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-lg">
                      check_circle
                    </span>
                    <span>Guardar</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingDressCode(false)}
                    className="text-primary font-sans text-xs font-semibold uppercase tracking-widest underline decoration-accent-gold underline-offset-4 cursor-pointer"
                  >
                    Cancelar
                  </button>
                </div>
              </div>

              <div className="md:col-span-5 space-y-4">
                <ImageUploadDropzone
                  value={dressImgDraft}
                  onChange={(url) =>
                    setDressImgDraft(url || DEFAULT_DRESS_CODE_IMAGE)
                  }
                  folder="events"
                  label="Imagen de referencia"
                  helperText="Sube una foto de inspiración para el código de vestimenta"
                  aspectRatio="square"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {onNext && (
        <div className="flex justify-end pt-4">
          <button
            type="button"
            onClick={onNext}
            className="bg-primary text-white px-8 py-4 rounded-xl font-sans text-xs sm:text-sm font-semibold uppercase tracking-widest hover:bg-primary-container transition-all duration-300 shadow-2xl flex items-center gap-2 cursor-pointer"
          >
            <span>IR A LISTA DE REGALOS</span>
            <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
      )}
    </div>
  );
}

