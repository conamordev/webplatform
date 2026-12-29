"use client";

import React, { useState } from "react";
import { ColorPaletteOption, EventDraft, FontStyleOption } from "./types";

const RSVP_HERO_BG =
  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=2000&q=85";

interface PreviewRsvpViewProps {
  draft: EventDraft;
  palette: ColorPaletteOption;
  fontId: FontStyleOption["id"];
}

export default function PreviewRsvpView({
  draft,
  palette,
  fontId,
}: PreviewRsvpViewProps) {
  const [attending, setAttending] = useState(true);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "confirmed">(
    "idle"
  );

  const headingFontClass =
    fontId === "sans"
      ? "font-sans uppercase"
      : fontId === "italic"
        ? "font-serif italic"
        : "font-serif";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) return;
    setStatus("submitting");
    setTimeout(() => {
      setStatus("confirmed");
      setFullName("");
      setEmail("");
      setPhone("");
      setTimeout(() => {
        setStatus("idle");
      }, 3200);
    }, 600);
  };

  return (
    <div>
      {/* Hero Banner */}
      <div className="relative min-h-[340px] md:min-h-[420px] flex items-center justify-center overflow-hidden pt-36 pb-16 sm:pt-40 sm:pb-20">
        <div className="absolute inset-0 z-0">
          <img
            alt="Papelería editorial de lujo"
            className="w-full h-full object-cover grayscale-[20%]"
            src={RSVP_HERO_BG}
          />
          <div className="absolute inset-0 bg-background/55" />
        </div>
        <div className="relative z-10 text-center px-6">
          <span
            className="font-sans text-xs sm:text-sm font-semibold tracking-[0.4em] uppercase mb-4 block"
            style={{ color: palette.primary }}
          >
            Confirmar Asistencia
          </span>
          <h1
            className={`${headingFontClass} text-6xl sm:text-8xl md:text-[112px] leading-none font-bold uppercase tracking-tighter`}
            style={{ color: palette.primary }}
          >
            RSVP
          </h1>
        </div>
      </div>

      {/* RSVP Form Section */}
      <section className="max-w-4xl mx-auto px-5 sm:px-6 pt-12 md:pt-16 relative z-20 pb-20 md:pb-24">
        <div className="bg-white border border-accent-gold rounded-xl p-8 sm:p-12 md:p-16 shadow-2xl relative">
          <div className="absolute inset-4 border-2 border-accent-gold rounded-xl pointer-events-none z-10" />

          <div className="max-w-2xl mx-auto text-center mb-10 sm:mb-12 relative z-20">
            <h2
              className={`${headingFontClass} text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 leading-tight`}
              style={{ color: palette.primary }}
            >
              Sería un honor contar con su presencia
            </h2>
            <p className="font-body text-base sm:text-xl text-on-surface-variant italic">
              Favor de completar los detalles a continuación para confirmar tu
              asistencia.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-10 relative z-20">
            {/* Attendance Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <label className="relative cursor-pointer block">
                <input
                  type="radio"
                  name="attendance"
                  checked={attending}
                  onChange={() => setAttending(true)}
                  className="sr-only"
                />
                <div
                  className="p-6 border rounded-xl flex flex-col items-center justify-center gap-3 transition-all"
                  style={
                    attending
                      ? {
                          borderColor: palette.primary,
                          backgroundColor: `${palette.primary}0D`,
                        }
                      : { borderColor: "#E8DFD3" }
                  }
                >
                  <span
                    className="material-symbols-outlined text-4xl"
                    style={{
                      color: attending ? palette.primary : "#69565A",
                    }}
                  >
                    check_circle
                  </span>
                  <span className="font-sans text-xs sm:text-sm font-semibold tracking-widest uppercase text-on-surface">
                    Asistiré con gusto
                  </span>
                </div>
              </label>

              <label className="relative cursor-pointer block">
                <input
                  type="radio"
                  name="attendance"
                  checked={!attending}
                  onChange={() => setAttending(false)}
                  className="sr-only"
                />
                <div
                  className="p-6 border rounded-xl flex flex-col items-center justify-center gap-3 transition-all"
                  style={
                    !attending
                      ? {
                          borderColor: palette.primary,
                          backgroundColor: `${palette.primary}0D`,
                        }
                      : { borderColor: "#E8DFD3" }
                  }
                >
                  <span
                    className="material-symbols-outlined text-4xl"
                    style={{
                      color: !attending ? palette.primary : "#69565A",
                    }}
                  >
                    cancel
                  </span>
                  <span className="font-sans text-xs sm:text-sm font-semibold tracking-widest uppercase text-on-surface text-center">
                    Lamentablemente no podré
                  </span>
                </div>
              </label>
            </div>

            {/* Personal Details */}
            <div className="space-y-8">
              <div>
                <label className="font-sans text-xs font-semibold tracking-widest uppercase text-on-surface-variant mb-2 block">
                  Nombre Completo
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="EJ. JULIÁN DE LA RIVA"
                  className="w-full bg-transparent border-0 border-b border-primary py-3 font-body text-base sm:text-lg text-on-surface focus:outline-none focus:border-b-2 transition-all placeholder:text-on-surface-variant/50"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="font-sans text-xs font-semibold tracking-widest uppercase text-on-surface-variant mb-2 block">
                    Correo Electrónico
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="julian@ejemplo.com"
                    className="w-full bg-transparent border-0 border-b border-primary py-3 font-body text-base sm:text-lg text-on-surface focus:outline-none focus:border-b-2 transition-all placeholder:text-on-surface-variant/50"
                  />
                </div>

                <div>
                  <label className="font-sans text-xs font-semibold tracking-widest uppercase text-on-surface-variant mb-2 block">
                    Teléfono de Contacto
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+52 000 000 0000"
                    className="w-full bg-transparent border-0 border-b border-primary py-3 font-body text-base sm:text-lg text-on-surface focus:outline-none focus:border-b-2 transition-all placeholder:text-on-surface-variant/50"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4 text-center">
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center justify-center px-12 py-4 text-white font-sans text-xs sm:text-sm font-semibold tracking-[0.28em] uppercase transition-all hover:scale-[1.02] active:scale-95 rounded-xl shadow-xl cursor-pointer disabled:opacity-70"
                style={{
                  backgroundColor:
                    status === "confirmed" ? "#B59311" : palette.primary,
                }}
              >
                {status === "submitting" ? (
                  <span className="material-symbols-outlined animate-spin">
                    progress_activity
                  </span>
                ) : status === "confirmed" ? (
                  "¡Gracias por confirmar!"
                ) : (
                  "Confirmar Reservación"
                )}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Aesthetic Divider */}
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 md:px-16 lg:px-20 py-10">
        <div className="h-px bg-muted-border w-full" />
      </div>

      {/* Additional Info */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 md:px-16 lg:px-20 grid grid-cols-1 md:grid-cols-3 gap-8 pb-24 text-center">
        <div className="space-y-2.5">
          <span className="material-symbols-outlined text-accent-gold text-3xl">
            location_on
          </span>
          <h3 className="font-sans text-xs font-semibold tracking-widest uppercase text-on-surface">
            Ubicación
          </h3>
          <p className="font-body text-sm sm:text-base text-on-surface-variant">
            {draft.locationName
              ? `${draft.locationName}, ${draft.city}`
              : draft.city}
          </p>
        </div>

        <div className="space-y-2.5">
          <span className="material-symbols-outlined text-accent-gold text-3xl">
            schedule
          </span>
          <h3 className="font-sans text-xs font-semibold tracking-widest uppercase text-on-surface">
            Horario
          </h3>
          <p className="font-body text-sm sm:text-base text-on-surface-variant">
            Recepción: {draft.time || "18:00"} hrs
          </p>
        </div>

        <div className="space-y-2.5">
          <span className="material-symbols-outlined text-accent-gold text-3xl">
            styler
          </span>
          <h3 className="font-sans text-xs font-semibold tracking-widest uppercase text-on-surface">
            Código de Vestimenta
          </h3>
          <p className="font-body text-sm sm:text-base text-on-surface-variant">
            {draft.dressCodeType}
          </p>
        </div>
      </section>
    </div>
  );
}

