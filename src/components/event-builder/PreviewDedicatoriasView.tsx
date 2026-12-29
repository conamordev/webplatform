"use client";

import React, { useState } from "react";
import { ColorPaletteOption, EventDraft, FontStyleOption } from "./types";

const DEDICATORIAS_HERO_BG =
  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=2000&q=85";

interface PreviewMessage {
  id: string;
  author: string;
  text: string;
}

const INITIAL_MESSAGES: PreviewMessage[] = [
  {
    id: "m1",
    author: "Familia González Ortiz",
    text: "Que la felicidad de este día sea solo el comienzo de una vida eterna llena de complicidad y amor. ¡Los queremos muchísimo!",
  },
  {
    id: "m2",
    author: "Lucía y Marcos",
    text: "Brindamos por vuestra unión. Gracias por hacernos partícipes de este capítulo tan especial en vuestra historia.",
  },
  {
    id: "m3",
    author: "Santiago de la Torre",
    text: "El amor no es mirarse el uno al otro, sino mirar los dos en la misma dirección. ¡Felicidades pareja!",
  },
];

interface PreviewDedicatoriasViewProps {
  draft: EventDraft;
  palette: ColorPaletteOption;
  fontId: FontStyleOption["id"];
}

export default function PreviewDedicatoriasView({
  draft,
  palette,
  fontId,
}: PreviewDedicatoriasViewProps) {
  const [messages, setMessages] = useState<PreviewMessage[]>(INITIAL_MESSAGES);
  const [author, setAuthor] = useState("");
  const [text, setText] = useState("");
  const [sent, setSent] = useState(false);

  const headingFontClass =
    fontId === "sans"
      ? "font-sans uppercase"
      : fontId === "italic"
        ? "font-serif italic"
        : "font-serif";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !text.trim()) return;
    setMessages((prev) => [
      { id: `m_${Date.now()}`, author: author.trim(), text: text.trim() },
      ...prev,
    ]);
    setAuthor("");
    setText("");
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div>
      {/* Hero Banner */}
      <div className="relative min-h-[340px] md:min-h-[420px] flex items-center justify-center overflow-hidden pt-36 pb-16 sm:pt-40 sm:pb-20">
        <div className="absolute inset-0 z-0">
          <img
            alt="Papelería editorial de lujo"
            className="w-full h-full object-cover grayscale-[20%]"
            src={DEDICATORIAS_HERO_BG}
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
            className={`${headingFontClass} text-5xl sm:text-7xl md:text-[96px] lg:text-[104px] leading-none font-bold uppercase tracking-tighter`}
            style={{ color: palette.primary }}
          >
            DEDICATORIAS
          </h1>
        </div>
      </div>

      {/* Message Form Card */}
      <section className="max-w-4xl mx-auto px-5 sm:px-6 pt-12 md:pt-16 relative z-20 pb-20 md:pb-24">
        <div className="bg-white border border-accent-gold rounded-xl p-8 sm:p-12 md:p-16 shadow-2xl relative">
          <div className="absolute inset-4 border-2 border-accent-gold rounded-xl pointer-events-none z-10" />

          <form onSubmit={handleSubmit} className="space-y-10 relative z-20">
            <div className="max-w-2xl mx-auto text-center">
              <h2
                className={`${headingFontClass} text-3xl sm:text-5xl font-bold mb-4`}
                style={{ color: palette.primary }}
              >
                Déjanos un Mensaje
              </h2>
              <p className="font-body text-base sm:text-xl text-on-surface-variant italic">
                Tus palabras son el mejor regalo que podemos recibir.
              </p>
            </div>

            <div className="space-y-8">
              <div>
                <label className="font-sans text-xs tracking-widest uppercase text-on-surface-variant mb-2 block font-semibold">
                  NOMBRE
                </label>
                <input
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Tu nombre completo"
                  className="w-full bg-transparent border-0 border-b border-primary py-3 font-body text-base sm:text-lg text-on-surface focus:outline-none focus:border-b-2 transition-all placeholder:text-on-surface-variant/50"
                />
              </div>

              <div>
                <label className="font-sans text-xs tracking-widest uppercase text-on-surface-variant mb-2 block font-semibold">
                  TU MENSAJE / DEDICATORIA
                </label>
                <textarea
                  required
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Escribe tus mejores deseos aquí..."
                  className="w-full bg-transparent border-0 border-b border-primary py-3 font-body text-base sm:text-lg text-on-surface focus:outline-none focus:border-b-2 transition-all min-h-[140px] resize-none placeholder:text-on-surface-variant/50"
                />
              </div>
            </div>

            <div className="pt-4 text-center">
              <button
                type="submit"
                className="inline-flex items-center justify-center px-12 py-4 text-white font-sans text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase transition-all hover:scale-[1.02] active:scale-95 rounded-xl shadow-xl cursor-pointer"
                style={{
                  backgroundColor: sent ? "#B59311" : palette.primary,
                }}
              >
                {sent ? "¡Gracias por tu dedicatoria!" : "ENVIAR MENSAJE"}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Guest Messages Grid */}
      <section className="max-w-[1280px] mx-auto px-5 sm:px-8 md:px-16 lg:px-20 pb-20">
        <div className="text-center mb-14">
          <span
            className="material-symbols-outlined mb-3 text-3xl block"
            style={{ color: palette.primary }}
          >
            favorite
          </span>
          <h2
            className={`${headingFontClass} text-3xl sm:text-5xl font-bold mb-2`}
            style={{ color: palette.primary }}
          >
            Nuestros Invitados
          </h2>
          <p className="font-sans text-xs font-semibold tracking-widest uppercase text-on-surface-variant">
            LOS MENSAJES DE QUIENES NOS ACOMPAÑAN
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className="bg-white p-8 rounded-xl border-t-4 border-accent-gold shadow-lg relative"
            >
              <span className="material-symbols-outlined text-muted-border absolute top-4 right-4 text-4xl opacity-40">
                format_quote
              </span>
              <p className="font-body text-sm sm:text-base italic text-on-surface-variant mb-6 leading-relaxed">
                &lsquo;{msg.text}&rsquo;
              </p>
              <p
                className="font-sans text-xs font-semibold uppercase tracking-widest"
                style={{ color: palette.primary }}
              >
                — {msg.author}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Aesthetic Divider */}
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 md:px-16 lg:px-20 py-10">
        <div className="h-px bg-muted-border w-full" />
      </div>

      {/* Additional Info Strip */}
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

