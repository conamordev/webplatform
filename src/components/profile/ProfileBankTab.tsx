"use client";

import React, { useState } from "react";
import Link from "next/link";
import { UserProfile } from "@/lib/auth-context";

interface ProfileBankTabProps {
  formData: UserProfile;
  onChange: (next: UserProfile) => void;
  onDiscard: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

const DOC_LABELS: Record<UserProfile["documentType"], string> = {
  ine: "INE",
  curp: "CURP",
  rfc: "RFC",
  passport: "Pasaporte",
};

export default function ProfileBankTab({
  formData,
  onChange,
  onDiscard,
  onSubmit,
}: ProfileBankTabProps) {
  const [currency, setCurrency] = useState("MXN");

  return (
    <div>
      <div className="mb-10 md:mb-12 border-b border-muted-border pb-6 flex flex-col sm:flex-row justify-between sm:items-end gap-4">
        <div>
          <h1 className="font-serif text-4xl sm:text-5xl text-primary italic font-bold leading-tight mb-2">
            Información Bancaria
          </h1>
          <p className="font-body text-base sm:text-lg text-on-surface-variant italic">
            Configura tus datos para recibir los regalos en efectivo de tus
            eventos.
          </p>
        </div>
        <div className="hidden md:block shrink-0">
          <span className="text-accent-gold font-sans text-xs font-semibold italic uppercase tracking-[0.2em]">
            Expediente N° 2026-001
          </span>
        </div>
      </div>

      {/* Info Banner + Stripe Connect Onboarding */}
      <div className="bg-surface-container-low/70 p-5 sm:p-6 rounded-lg mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-muted-border">
        <div className="flex items-start gap-3">
          <span className="material-symbols-outlined text-primary shrink-0">
            info
          </span>
          <p className="font-body text-sm sm:text-base text-on-surface-variant">
            Usaremos tu nombre y documento de identidad para asociarlos con tu
            cuenta bancaria.
          </p>
        </div>
        <Link
          href="/dashboard/onboarding"
          className="px-4 py-2 rounded-lg border border-primary/40 text-primary hover:bg-primary hover:text-white font-sans text-[11px] font-semibold uppercase tracking-widest transition-all shrink-0 inline-flex items-center gap-1.5 self-start sm:self-center"
        >
          <span>Stripe Express</span>
          <span className="material-symbols-outlined text-sm">open_in_new</span>
        </Link>
      </div>

      <form onSubmit={onSubmit} className="space-y-10">
        {/* Datos del Titular */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-[1px] bg-accent-gold" />
          <h3 className="font-sans text-xs sm:text-sm font-semibold text-accent-gold uppercase tracking-[0.3em]">
            Datos del Titular
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 sm:gap-y-10">
          <div className="relative group">
            <label className="block font-sans text-xs text-on-surface-variant uppercase tracking-wider mb-2 group-focus-within:text-primary transition-colors">
              Titular de la cuenta
            </label>
            <input
              type="text"
              required
              value={formData.bankInfo.holderName}
              onChange={(e) =>
                onChange({
                  ...formData,
                  bankInfo: {
                    ...formData.bankInfo,
                    holderName: e.target.value,
                  },
                })
              }
              className="w-full bg-transparent border-0 border-b border-muted-border focus:border-b-2 focus:border-primary focus:ring-0 px-0 py-2 font-body text-base text-ink-black transition-all outline-none"
            />
          </div>

          <div className="relative">
            <label className="block font-sans text-xs text-on-surface-variant uppercase tracking-wider mb-2">
              Documento de identificación
            </label>
            <div className="flex items-center gap-2 py-2 border-b border-muted-border">
              <span className="material-symbols-outlined text-primary text-base">
                {formData.documentValidated ? "check_circle" : "pending"}
              </span>
              <span className="font-body text-base text-ink-black">
                {DOC_LABELS[formData.documentType]} (
                {formData.documentValidated ? "Confirmado" : "Pendiente"})
              </span>
            </div>
          </div>

          <div className="relative md:col-span-2 group">
            <label className="block font-sans text-xs text-on-surface-variant uppercase tracking-wider mb-2 group-focus-within:text-primary transition-colors">
              País
            </label>
            <select
              value={formData.country}
              onChange={(e) =>
                onChange({ ...formData, country: e.target.value })
              }
              className="w-full bg-transparent border-0 border-b border-muted-border focus:border-b-2 focus:border-primary focus:ring-0 px-0 py-2 font-body text-base text-ink-black transition-all cursor-pointer outline-none"
            >
              <option value="México">México</option>
              <option value="España">España</option>
              <option value="Estados Unidos">Estados Unidos</option>
            </select>
          </div>
        </div>

        {/* Detalles de la Cuenta */}
        <div className="flex items-center gap-3 mb-6 pt-6">
          <div className="w-10 h-[1px] bg-accent-gold" />
          <h3 className="font-sans text-xs sm:text-sm font-semibold text-accent-gold uppercase tracking-[0.3em]">
            Detalles de la Cuenta
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-8 sm:gap-y-10">
          <div className="relative group">
            <label className="block font-sans text-xs text-on-surface-variant uppercase tracking-wider mb-2 group-focus-within:text-primary transition-colors">
              Banco
            </label>
            <select
              value={formData.bankInfo.bankName}
              onChange={(e) =>
                onChange({
                  ...formData,
                  bankInfo: { ...formData.bankInfo, bankName: e.target.value },
                })
              }
              className="w-full bg-transparent border-0 border-b border-muted-border focus:border-b-2 focus:border-primary focus:ring-0 px-0 py-2 font-body text-base text-ink-black transition-all cursor-pointer outline-none"
            >
              <option value="BBVA México">BBVA</option>
              <option value="Santander">Santander</option>
              <option value="Banorte">Banorte</option>
              <option value="HSBC">HSBC</option>
              <option value="Citibanamex">Citibanamex</option>
              <option value="Scotiabank">Scotiabank</option>
              <option value="Nu México">Nu México</option>
              <option value="Mercado Pago">Mercado Pago</option>
            </select>
          </div>

          <div className="relative group">
            <label className="block font-sans text-xs text-on-surface-variant uppercase tracking-wider mb-2 group-focus-within:text-primary transition-colors">
              Tipo de cuenta
            </label>
            <select
              value={formData.bankInfo.accountType}
              onChange={(e) =>
                onChange({
                  ...formData,
                  bankInfo: {
                    ...formData.bankInfo,
                    accountType: e.target.value as
                      | "cheques"
                      | "debito"
                      | "ahorro",
                  },
                })
              }
              className="w-full bg-transparent border-0 border-b border-muted-border focus:border-b-2 focus:border-primary focus:ring-0 px-0 py-2 font-body text-base text-ink-black transition-all cursor-pointer outline-none"
            >
              <option value="ahorro">Ahorro</option>
              <option value="cheques">Corriente / Cheques</option>
              <option value="debito">Débito / Nómina</option>
            </select>
          </div>

          <div className="relative group">
            <label className="block font-sans text-xs text-on-surface-variant uppercase tracking-wider mb-2 group-focus-within:text-primary transition-colors">
              Moneda de cuenta
            </label>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="w-full bg-transparent border-0 border-b border-muted-border focus:border-b-2 focus:border-primary focus:ring-0 px-0 py-2 font-body text-base text-ink-black transition-all cursor-pointer outline-none"
            >
              <option value="MXN">MXN - Peso Mexicano</option>
              <option value="USD">USD - Dólar Estadounidense</option>
              <option value="EUR">EUR - Euro</option>
            </select>
          </div>

          <div className="relative md:col-span-1 group">
            <label className="block font-sans text-xs text-on-surface-variant uppercase tracking-wider mb-2 group-focus-within:text-primary transition-colors">
              Número de cuenta
            </label>
            <input
              type="text"
              placeholder="0000000000"
              value={formData.bankInfo.accountNumber}
              onChange={(e) =>
                onChange({
                  ...formData,
                  bankInfo: {
                    ...formData.bankInfo,
                    accountNumber: e.target.value,
                  },
                })
              }
              className="w-full bg-transparent border-0 border-b border-muted-border focus:border-b-2 focus:border-primary focus:ring-0 px-0 py-2 font-body text-base text-ink-black transition-all outline-none"
            />
          </div>

          <div className="relative md:col-span-2 group">
            <label className="block font-sans text-xs text-on-surface-variant uppercase tracking-wider mb-2 group-focus-within:text-primary transition-colors">
              CLABE (18 dígitos)
            </label>
            <input
              type="text"
              required
              maxLength={18}
              placeholder="000 000 0000000000 0"
              value={formData.bankInfo.clabe}
              onChange={(e) =>
                onChange({
                  ...formData,
                  bankInfo: { ...formData.bankInfo, clabe: e.target.value },
                })
              }
              className="w-full bg-transparent border-0 border-b border-muted-border focus:border-b-2 focus:border-primary focus:ring-0 px-0 py-2 font-body text-base text-ink-black tracking-wider transition-all outline-none"
            />
          </div>
        </div>

        {/* Botones */}
        <div className="mt-12 flex flex-wrap justify-end gap-4 sm:gap-6">
          <button
            type="button"
            onClick={onDiscard}
            className="px-8 py-3 border border-primary text-primary font-sans text-xs font-semibold uppercase tracking-wider hover:bg-primary hover:text-white transition-all active:scale-95 rounded-lg cursor-pointer"
          >
            Descartar
          </button>
          <button
            type="submit"
            className="px-10 sm:px-12 py-3 bg-primary text-white font-sans text-xs font-semibold uppercase tracking-widest hover:bg-primary-container transition-all active:scale-95 shadow-lg rounded-lg cursor-pointer"
          >
            Guardar Cambios
          </button>
        </div>
      </form>
    </div>
  );
}

