"use client";

import React, { useState } from "react";
import Link from "next/link";
import { EventData } from "@/lib/auth-context";

const FALLBACK_EVENT_IMAGE =
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85";

interface ProfileEventsTabProps {
  hostEvents: EventData[];
  guestEvents: EventData[];
}

function getInitialsPair(hostNames: string): [string, string] {
  const parts = hostNames
    .split(/&| y /i)
    .map((p) => p.trim())
    .filter(Boolean);
  const toInitials = (str: string) =>
    str
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w.charAt(0).toUpperCase())
      .join("");
  if (parts.length >= 2) {
    return [toInitials(parts[0]) || "CA", toInitials(parts[1]) || "EV"];
  }
  return [toInitials(hostNames) || "CA", "EV"];
}

export default function ProfileEventsTab({
  hostEvents,
  guestEvents,
}: ProfileEventsTabProps) {
  const [roleTab, setRoleTab] = useState<"host" | "guest">("host");

  const visibleEvents = roleTab === "host" ? hostEvents : guestEvents;

  return (
    <div>
      <header className="mb-10 sm:mb-12">
        <h1 className="font-serif text-4xl sm:text-5xl text-primary font-bold mb-6">
          Mis eventos
        </h1>
        <div className="flex border-b border-muted-border">
          <button
            type="button"
            onClick={() => setRoleTab("host")}
            className={`px-6 sm:px-8 py-4 font-sans text-xs sm:text-sm font-semibold uppercase tracking-widest transition-colors cursor-pointer ${
              roleTab === "host"
                ? "text-primary border-b-2 border-primary"
                : "text-on-surface-variant hover:text-primary"
            }`}
          >
            Soy anfitrión
          </button>
          <button
            type="button"
            onClick={() => setRoleTab("guest")}
            className={`px-6 sm:px-8 py-4 font-sans text-xs sm:text-sm font-semibold uppercase tracking-widest transition-colors cursor-pointer ${
              roleTab === "guest"
                ? "text-primary border-b-2 border-primary"
                : "text-on-surface-variant hover:text-primary"
            }`}
          >
            Soy invitado
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
        {visibleEvents.map((evt) => {
          const [firstInit, secondInit] = getInitialsPair(evt.hostNames);
          const guestsBadge = Math.max(
            evt.rsvps.reduce((sum, r) => sum + (r.guestsCount || 1), 0),
            evt.gifts.length
          );

          return (
            <div
              key={evt.id}
              className="group relative bg-background border border-muted-border p-2 rounded-lg flex flex-col"
            >
              <div className="overflow-hidden relative aspect-[1.5] rounded-md">
                <img
                  alt={evt.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src={evt.coverImage || FALLBACK_EVENT_IMAGE}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_EVENT_IMAGE;
                  }}
                />
                <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-wider rounded-sm">
                  {roleTab === "host" ? "Próximamente" : "Invitado"}
                </div>
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-accent-gold mb-3">
                    {evt.date}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-[28px] font-semibold text-ink-black mb-4 leading-tight">
                    {evt.title}
                  </h3>
                  <div className="flex items-center gap-2 text-on-surface-variant mb-6">
                    <span className="material-symbols-outlined text-sm">
                      location_on
                    </span>
                    <span className="font-body text-sm italic">
                      {[evt.locationName, evt.city].filter(Boolean).join(", ")}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-center border-t border-muted-border pt-6 gap-4">
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full border border-background bg-surface-container flex items-center justify-center font-sans text-[10px] font-semibold text-ink-black">
                      {firstInit}
                    </div>
                    <div className="w-8 h-8 rounded-full border border-background bg-primary text-white flex items-center justify-center font-sans text-[10px] font-semibold">
                      {secondInit}
                    </div>
                    <div className="w-8 h-8 rounded-full border border-background bg-surface-variant text-on-surface-variant flex items-center justify-center font-sans text-[10px] font-semibold">
                      +{guestsBadge}
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <Link
                      href={`/evento/${evt.slug}`}
                      className="font-sans text-[11px] font-semibold uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors"
                    >
                      Ver sitio
                    </Link>
                    {roleTab === "host" && (
                      <Link
                        href={`/evento/${evt.slug}/configuracion`}
                        className="font-sans text-xs font-semibold uppercase tracking-widest text-primary border-b border-primary hover:border-b-2 transition-all"
                      >
                        Gestionar
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Create New Event Card (Host) / Find Event Card (Guest) */}
        {roleTab === "host" ? (
          <Link
            href="/crear-evento"
            className="border border-dashed border-muted-border rounded-lg p-10 sm:p-12 flex flex-col items-center justify-center text-center bg-white/50 hover:bg-white transition-colors group"
          >
            <div className="w-20 h-20 rounded-full border border-muted-border flex items-center justify-center mb-6 group-hover:border-primary transition-colors">
              <span className="material-symbols-outlined text-muted-border text-3xl group-hover:text-primary transition-colors">
                add_circle
              </span>
            </div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-on-surface-variant mb-2">
              NUEVA CELEBRACIÓN
            </p>
            <p className="font-body text-sm sm:text-base text-on-surface-variant italic mb-8">
              Crea una mesa de regalos digital personalizada para tu próximo
              evento.
            </p>
            <span className="border border-primary text-primary px-8 py-2.5 font-sans text-xs font-semibold uppercase tracking-widest group-hover:bg-primary group-hover:text-white transition-all rounded-lg">
              Crear nuevo evento
            </span>
          </Link>
        ) : (
          visibleEvents.length === 0 && (
            <Link
              href="/buscar-eventos"
              className="md:col-span-2 border border-dashed border-muted-border rounded-lg p-12 flex flex-col items-center justify-center text-center bg-white/50 hover:bg-white transition-colors group"
            >
              <div className="w-20 h-20 rounded-full border border-muted-border flex items-center justify-center mb-6 group-hover:border-primary transition-colors">
                <span className="material-symbols-outlined text-muted-border text-3xl group-hover:text-primary transition-colors">
                  search
                </span>
              </div>
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-on-surface-variant mb-2">
                SIN INVITACIONES REGISTRADAS
              </p>
              <p className="font-body text-sm sm:text-base text-on-surface-variant italic mb-8">
                Aún no apareces como invitado en ningún evento activo.
              </p>
              <span className="border border-primary text-primary px-8 py-2.5 font-sans text-xs font-semibold uppercase tracking-widest group-hover:bg-primary group-hover:text-white transition-all rounded-lg">
                Buscar evento
              </span>
            </Link>
          )
        )}
      </div>
    </div>
  );
}

