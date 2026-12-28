"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BuilderTab,
  COLOR_PALETTES,
  FONT_OPTIONS,
  FontStyleOption,
} from "./types";

interface EventBuilderSidebarProps {
  activeTab: BuilderTab;
  onSelectTab: (tab: BuilderTab) => void;
  paletteId: string;
  onSelectPalette: (id: string) => void;
  fontId: FontStyleOption["id"];
  onSelectFont: (id: FontStyleOption["id"]) => void;
  onShareEvent: () => void;
  isSharing?: boolean;
  isLoggedIn: boolean;
  onLogout: () => void;
}

export default function EventBuilderSidebar({
  activeTab,
  onSelectTab,
  paletteId,
  onSelectPalette,
  fontId,
  onSelectFont,
  onShareEvent,
  isSharing = false,
  isLoggedIn,
  onLogout,
}: EventBuilderSidebarProps) {
  const [configOpen, setConfigOpen] = useState(true);
  const [webOpen, setWebOpen] = useState(true);
  const [styleOpen, setStyleOpen] = useState(true);

  const isConfigActive = activeTab === "info" || activeTab === "hosts";
  const isWebActive = activeTab === "web-details";

  return (
    <>
      {/* Mobile Tab Bar (< md) */}
      <div className="md:hidden px-4 pt-28 pb-2">
        <div className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {[
            { id: "info" as BuilderTab, label: "Información", icon: "settings" },
            { id: "hosts" as BuilderTab, label: "Anfitriones", icon: "group" },
            { id: "web-details" as BuilderTab, label: "Web del evento", icon: "language" },
            { id: "gifts" as BuilderTab, label: "Regalos", icon: "card_giftcard" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-sans text-[11px] font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                activeTab === item.id
                  ? "bg-primary text-white shadow-md"
                  : "bg-white border border-muted-border text-on-surface-variant"
              }`}
            >
              <span className="material-symbols-outlined text-base">
                {item.icon}
              </span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Desktop Fixed SideNavBar */}
      <aside className="fixed left-0 top-0 h-screen w-64 pt-36 border-r border-muted-border bg-background/95 backdrop-blur-sm flex-col gap-2 p-4 hidden md:flex z-40 overflow-y-auto">
        <div className="mb-6 px-2">
          <h2 className="font-sans text-xs font-semibold tracking-wider uppercase text-primary">
            Gestión de Evento
          </h2>
          <p className="font-sans text-xs text-on-surface-variant opacity-70 mt-1">
            Dashboard de Anfitrión
          </p>
        </div>

        <nav className="flex flex-col gap-1.5 flex-grow">
          {/* Configuración evento */}
          <div>
            <button
              type="button"
              onClick={() => {
                setConfigOpen((prev) => !prev);
                if (!isConfigActive) onSelectTab("info");
              }}
              className={`w-full flex items-center justify-between p-3 text-left transition-all duration-200 rounded-xl cursor-pointer ${
                isConfigActive
                  ? "bg-rosa-petalo/35 text-primary font-bold border-l-4 border-primary"
                  : "text-on-surface-variant hover:bg-surface-container-low font-semibold"
              }`}
            >
              <span className="flex items-center gap-3 font-sans text-xs tracking-wider uppercase">
                <span className="material-symbols-outlined text-[20px]">
                  settings
                </span>
                Configuración evento
              </span>
              <span className="material-symbols-outlined text-[18px]">
                {configOpen ? "expand_less" : "expand_more"}
              </span>
            </button>

            {configOpen && (
              <div className="ml-9 flex flex-col gap-1 py-2">
                <button
                  type="button"
                  onClick={() => onSelectTab("info")}
                  className={`p-2 text-left font-sans text-xs transition-colors cursor-pointer ${
                    activeTab === "info"
                      ? "text-primary font-bold"
                      : "text-on-surface-variant hover:text-primary"
                  }`}
                >
                  Información del evento
                </button>
                <button
                  type="button"
                  onClick={() => onSelectTab("hosts")}
                  className={`p-2 text-left font-sans text-xs transition-colors cursor-pointer ${
                    activeTab === "hosts"
                      ? "text-primary font-bold"
                      : "text-on-surface-variant hover:text-primary"
                  }`}
                >
                  Anfitriones y permisos
                </button>
              </div>
            )}
          </div>

          {/* Web del evento */}
          <div>
            <button
              type="button"
              onClick={() => {
                setWebOpen((prev) => !prev);
                if (!isWebActive) onSelectTab("web-details");
              }}
              className={`w-full flex items-center justify-between p-3 text-left transition-all duration-200 rounded-xl cursor-pointer ${
                isWebActive
                  ? "bg-rosa-petalo/35 text-primary font-bold border-l-4 border-primary"
                  : "text-on-surface-variant hover:bg-surface-container-low font-semibold"
              }`}
            >
              <span className="flex items-center gap-3 font-sans text-xs tracking-wider uppercase">
                <span className="material-symbols-outlined text-[20px]">
                  language
                </span>
                Web del evento
              </span>
              <span className="material-symbols-outlined text-[18px]">
                {webOpen ? "expand_less" : "expand_more"}
              </span>
            </button>

            {webOpen && (
              <div className="pl-9 py-2 flex flex-col gap-2 text-on-surface-variant">
                <button
                  type="button"
                  onClick={() => onSelectTab("web-details")}
                  className={`text-left font-sans text-xs flex items-center gap-2 transition-colors cursor-pointer ${
                    activeTab === "web-details"
                      ? "text-primary font-bold"
                      : "hover:text-primary"
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]">
                    check_circle
                  </span>
                  <span>Detalle del evento</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onSelectTab("web-details");
                    setStyleOpen((prev) => !prev);
                  }}
                  className={`text-left font-sans text-xs flex items-center justify-between pr-2 transition-colors cursor-pointer ${
                    styleOpen
                      ? "text-primary font-bold"
                      : "hover:text-primary"
                  }`}
                >
                  <span>Estilo</span>
                  <span className="material-symbols-outlined text-[16px]">
                    {styleOpen ? "expand_less" : "expand_more"}
                  </span>
                </button>

                {/* Inline Estilo controls (Paleta de color + Tipo de letra) */}
                {styleOpen && (
                  <div className="mt-2 space-y-5 pr-2 pb-2">
                    <div className="space-y-2.5">
                      <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-primary block">
                        Paleta de color
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {COLOR_PALETTES.map((pal) => {
                          const selected = paletteId === pal.id;
                          return (
                            <button
                              key={pal.id}
                              type="button"
                              title={pal.name}
                              onClick={() => {
                                onSelectTab("web-details");
                                onSelectPalette(pal.id);
                              }}
                              className={`flex items-center justify-center p-1.5 rounded-full transition-all cursor-pointer ${
                                selected
                                  ? "border-2 border-primary bg-white shadow-sm"
                                  : "border border-transparent hover:border-muted-border"
                              }`}
                            >
                              <div className="flex -space-x-1">
                                <span
                                  className="w-3.5 h-3.5 rounded-full"
                                  style={{ backgroundColor: pal.primary }}
                                />
                                <span
                                  className="w-3.5 h-3.5 rounded-full border border-stone-200"
                                  style={{ backgroundColor: pal.secondary }}
                                />
                                <span
                                  className="w-3.5 h-3.5 rounded-full"
                                  style={{ backgroundColor: pal.accent }}
                                />
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-primary block">
                        Tipo de letra
                      </span>
                      <div className="grid grid-cols-1 gap-2">
                        {FONT_OPTIONS.map((font) => {
                          const selected = fontId === font.id;
                          const previewStyle: React.CSSProperties =
                            font.id === "sans"
                              ? {
                                  fontFamily: 'var(--font-sans), "Montserrat", sans-serif',
                                  fontStyle: "normal",
                                  textTransform: "uppercase",
                                }
                              : font.id === "italic"
                                ? {
                                    fontFamily: 'var(--font-serif), "Playfair Display", Georgia, serif',
                                    fontStyle: "italic",
                                  }
                                : {
                                    fontFamily: 'var(--font-serif), "Playfair Display", Georgia, serif',
                                    fontStyle: "normal",
                                  };

                          return (
                            <button
                              key={font.id}
                              type="button"
                              onClick={() => {
                                onSelectTab("web-details");
                                onSelectFont(font.id);
                              }}
                              className={`p-2.5 text-left rounded-lg border transition-all cursor-pointer bg-white ${
                                selected
                                  ? "border-primary ring-2 ring-primary/20 shadow-sm opacity-100"
                                  : "border-muted-border opacity-70 hover:opacity-100"
                              }`}
                            >
                              <span className="block text-[9px] font-sans font-bold uppercase tracking-wider text-primary mb-1">
                                {font.label}
                              </span>
                              <p
                                className="text-[11px] leading-tight truncate text-on-surface"
                                style={previewStyle}
                              >
                                Sofía &amp; Mateo · 2026
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Lista de regalos */}
          <button
            type="button"
            onClick={() => onSelectTab("gifts")}
            className={`w-full flex items-center gap-3 p-3 text-left transition-all duration-200 rounded-xl cursor-pointer font-sans text-xs tracking-wider uppercase ${
              activeTab === "gifts"
                ? "bg-rosa-petalo/35 text-primary font-bold border-l-4 border-primary"
                : "text-on-surface-variant hover:bg-surface-container-low font-semibold"
            }`}
          >
            <span className="material-symbols-outlined text-[20px]">
              card_giftcard
            </span>
            <span>Lista de regalos</span>
          </button>
        </nav>

        {/* Bottom Actions */}
        <div className="pt-4 border-t border-muted-border mt-auto flex flex-col gap-2">
          <button
            type="button"
            disabled={isSharing}
            onClick={onShareEvent}
            className="w-full bg-primary text-white py-3 px-4 font-sans text-xs font-semibold uppercase tracking-widest hover:bg-primary-container transition-all mb-2 rounded-xl shadow-md cursor-pointer disabled:opacity-60"
          >
            {isSharing ? "Guardando..." : "Compartir tu evento"}
          </button>

          <Link
            href="/ayuda"
            className="flex items-center gap-3 p-2.5 text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors rounded-xl"
          >
            <span className="material-symbols-outlined text-[18px]">help</span>
            <span className="font-sans text-xs font-semibold uppercase tracking-wider">
              Ayuda
            </span>
          </Link>

          {isLoggedIn ? (
            <button
              type="button"
              onClick={onLogout}
              className="flex items-center gap-3 p-2.5 text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors rounded-xl cursor-pointer w-full text-left"
            >
              <span className="material-symbols-outlined text-[18px]">
                logout
              </span>
              <span className="font-sans text-xs font-semibold uppercase tracking-wider">
                Cerrar sesión
              </span>
            </button>
          ) : (
            <Link
              href="/iniciar-sesion"
              className="flex items-center gap-3 p-2.5 text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition-colors rounded-xl"
            >
              <span className="material-symbols-outlined text-[18px]">
                login
              </span>
              <span className="font-sans text-xs font-semibold uppercase tracking-wider">
                Iniciar sesión
              </span>
            </Link>
          )}
        </div>
      </aside>
    </>
  );
}

