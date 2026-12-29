"use client";

import React from "react";
import Link from "next/link";

export type ProfileTab = "resumen" | "datos" | "banco" | "eventos" | "cuenta";

interface ProfileSidebarProps {
  activeTab: ProfileTab;
  onSelectTab: (tab: ProfileTab) => void;
  onLogout: () => void;
}

const NAV_ITEMS: { id: ProfileTab; label: string; icon: string }[] = [
  { id: "resumen", label: "Resumen", icon: "dashboard" },
  { id: "datos", label: "Mis Datos", icon: "person" },
  { id: "banco", label: "Información Bancaria", icon: "account_balance" },
  { id: "eventos", label: "Mis Eventos", icon: "event" },
  { id: "cuenta", label: "Mi Cuenta", icon: "manage_accounts" },
];

export default function ProfileSidebar({
  activeTab,
  onSelectTab,
  onLogout,
}: ProfileSidebarProps) {
  return (
    <>
      {/* Desktop Fixed SideNavBar */}
      <aside className="fixed left-0 top-0 h-screen w-64 pt-24 bg-background border-r border-muted-border z-40 hidden md:flex flex-col">
        <div className="mb-8 px-6 pt-12">
          <h3 className="font-sans text-xs font-semibold tracking-wider uppercase text-primary">
            Gestión de Evento
          </h3>
          <p className="font-sans text-xs text-on-surface-variant opacity-70 mt-0.5">
            Dashboard de Anfitrión
          </p>
        </div>

        <nav className="flex-1 flex flex-col gap-1.5 px-2 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`w-full text-left flex items-center gap-3 px-4 py-3 transition-all duration-200 cursor-pointer group ${
                  isActive
                    ? "bg-secondary-fixed/70 text-primary font-bold border-l-4 border-primary rounded-r-lg"
                    : "text-on-surface-variant hover:bg-surface-container-low rounded-lg"
                }`}
              >
                <span
                  className={`material-symbols-outlined text-[20px] ${
                    isActive ? "text-primary" : "group-hover:text-primary"
                  }`}
                >
                  {item.icon}
                </span>
                <span className="font-sans text-xs font-semibold tracking-wider uppercase">
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="mt-auto pb-8 border-t border-muted-border pt-4 px-2 space-y-1">
          <Link
            href="/ayuda"
            className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface-container-low transition-colors group rounded-lg"
          >
            <span className="material-symbols-outlined text-[20px] group-hover:text-primary">
              help
            </span>
            <span className="font-sans text-xs font-semibold tracking-wider uppercase">
              Ayuda
            </span>
          </Link>

          <button
            type="button"
            onClick={onLogout}
            className="w-full text-left flex items-center gap-3 px-4 py-3 text-rose-700 hover:bg-rose-50/70 transition-colors group rounded-lg cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px] text-rose-700">
              logout
            </span>
            <span className="font-sans text-xs font-semibold tracking-wider uppercase text-rose-700">
              Cerrar sesión
            </span>
          </button>
        </div>
      </aside>

      {/* Mobile Tab Selector */}
      <div className="md:hidden w-full overflow-x-auto pb-3 mb-6">
        <div className="flex gap-2 min-w-max">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-full font-sans text-[11px] font-semibold uppercase tracking-wider transition-all cursor-pointer border ${
                  isActive
                    ? "bg-primary text-white border-primary shadow-md"
                    : "bg-white/80 text-on-surface-variant border-muted-border"
                }`}
              >
                <span className="material-symbols-outlined text-base">
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}

