"use client";

import React from "react";
import Link from "next/link";
import { UserProfile } from "@/lib/auth-context";
import ImageUploadDropzone from "@/components/ui/ImageUploadDropzone";

interface ProfilePersonalDataTabProps {
  formData: UserProfile;
  onChange: (next: UserProfile) => void;
  onDiscard: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

export default function ProfilePersonalDataTab({
  formData,
  onChange,
  onDiscard,
  onSubmit,
}: ProfilePersonalDataTabProps) {
  return (
    <div>
      <div className="mb-10 md:mb-12 border-b border-muted-border pb-6 flex flex-col sm:flex-row justify-between sm:items-end gap-4">
        <div>
          <h1 className="font-serif text-4xl sm:text-5xl text-primary italic font-bold leading-tight mb-2">
            Mi Perfil
          </h1>
          <p className="font-body text-base sm:text-lg text-on-surface-variant italic">
            Gestiona tu información personal y documentos de verificación.
          </p>
        </div>
        <div className="hidden md:block shrink-0">
          <span className="text-accent-gold font-sans text-xs font-semibold italic uppercase tracking-[0.2em]">
            Expediente N° 2026-001
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-[1px] bg-accent-gold" />
        <h3 className="font-sans text-xs sm:text-sm font-semibold text-accent-gold uppercase tracking-[0.3em]">
          Mis Datos
        </h3>
      </div>

      <form onSubmit={onSubmit} className="space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 sm:gap-y-10">
          <div className="relative group">
            <label className="block font-sans text-xs text-on-surface-variant uppercase tracking-wider mb-2 group-focus-within:text-primary transition-colors">
              Nombre
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => onChange({ ...formData, name: e.target.value })}
              className="w-full bg-transparent border-0 border-b border-muted-border focus:border-b-2 focus:border-primary focus:ring-0 px-0 py-2 font-body text-base text-ink-black transition-all outline-none"
            />
          </div>

          <div className="relative group">
            <label className="block font-sans text-xs text-on-surface-variant uppercase tracking-wider mb-2 group-focus-within:text-primary transition-colors">
              Apellido
            </label>
            <input
              type="text"
              required
              value={formData.lastName}
              onChange={(e) =>
                onChange({ ...formData, lastName: e.target.value })
              }
              className="w-full bg-transparent border-0 border-b border-muted-border focus:border-b-2 focus:border-primary focus:ring-0 px-0 py-2 font-body text-base text-ink-black transition-all outline-none"
            />
          </div>

          <div className="relative group">
            <label className="block font-sans text-xs text-on-surface-variant uppercase tracking-wider mb-2 group-focus-within:text-primary transition-colors">
              Nacionalidad
            </label>
            <select
              value={formData.nationality}
              onChange={(e) =>
                onChange({ ...formData, nationality: e.target.value })
              }
              className="w-full bg-transparent border-0 border-b border-muted-border focus:border-b-2 focus:border-primary focus:ring-0 px-0 py-2 font-body text-base text-ink-black transition-all cursor-pointer outline-none"
            >
              <option value="Mexicana">México</option>
              <option value="Española">España</option>
              <option value="Colombiana">Colombia</option>
              <option value="Argentina">Argentina</option>
              <option value="Estadounidense">Estados Unidos</option>
            </select>
          </div>

          <div className="relative group">
            <label className="block font-sans text-xs text-on-surface-variant uppercase tracking-wider mb-2 group-focus-within:text-primary transition-colors">
              País de residencia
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
              <option value="Colombia">Colombia</option>
              <option value="Estados Unidos">Estados Unidos</option>
            </select>
          </div>

          <div className="relative group">
            <label className="block font-sans text-xs text-on-surface-variant uppercase tracking-wider mb-2 group-focus-within:text-primary transition-colors">
              Teléfono
            </label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => onChange({ ...formData, phone: e.target.value })}
              className="w-full bg-transparent border-0 border-b border-muted-border focus:border-b-2 focus:border-primary focus:ring-0 px-0 py-2 font-body text-base text-ink-black transition-all outline-none"
            />
          </div>

          <div className="relative group">
            <label className="block font-sans text-xs text-on-surface-variant uppercase tracking-wider mb-2 group-focus-within:text-primary transition-colors">
              Correo
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => onChange({ ...formData, email: e.target.value })}
              className="w-full bg-transparent border-0 border-b border-muted-border focus:border-b-2 focus:border-primary focus:ring-0 px-0 py-2 font-body text-base text-ink-black transition-all outline-none"
            />
          </div>
        </div>

        {/* Validación de Documentos */}
        <div className="mt-14 pt-10 border-t border-muted-border">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <h4 className="font-serif text-3xl sm:text-4xl text-primary italic font-bold">
              Validación de Documentos
            </h4>
            {formData.documentValidated && (
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-sans font-bold uppercase tracking-wider flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">
                  verified
                </span>
                <span>Validado</span>
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 items-start">
            <div className="md:col-span-1">
              <label className="block font-sans text-xs text-on-surface-variant uppercase tracking-wider mb-4">
                Tipo de Documento
              </label>
              <div className="flex flex-col gap-3">
                {[
                  { id: "ine" as const, label: "INE" },
                  { id: "curp" as const, label: "CURP" },
                  { id: "rfc" as const, label: "RFC" },
                  { id: "passport" as const, label: "Pasaporte" },
                ].map((doc) => {
                  const selected = formData.documentType === doc.id;
                  return (
                    <label
                      key={doc.id}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <input
                        type="radio"
                        name="doc_type"
                        checked={selected}
                        onChange={() =>
                          onChange({ ...formData, documentType: doc.id })
                        }
                        className="w-4 h-4 accent-primary border-muted-border cursor-pointer"
                      />
                      <span
                        className={`font-body text-base transition-colors ${
                          selected
                            ? "text-primary font-bold"
                            : "text-ink-black group-hover:text-primary"
                        }`}
                      >
                        {doc.label}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block font-sans text-xs text-on-surface-variant uppercase tracking-wider mb-4">
                Cargar foto del documento
              </label>
              <ImageUploadDropzone
                value={formData.documentFileName}
                onChange={(url) =>
                  onChange({
                    ...formData,
                    documentFileName: url,
                    documentValidated: Boolean(url),
                  })
                }
                folder="kyc"
                label=""
                helperText="Formatos permitidos: JPG, PNG (Máx 5MB). Almacenamiento seguro."
                aspectRatio="video"
              />
            </div>
          </div>
        </div>

        {/* Consentimientos */}
        <div className="mt-12 pt-8 border-t border-muted-border space-y-4">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.acceptedTerms}
              onChange={(e) =>
                onChange({ ...formData, acceptedTerms: e.target.checked })
              }
              className="mt-1 w-4 h-4 accent-primary border-muted-border rounded cursor-pointer"
            />
            <span className="font-body text-sm sm:text-base text-on-surface-variant">
              Acepto los{" "}
              <Link href="/aviso-legal" className="text-primary underline">
                términos y condiciones
              </Link>{" "}
              de Con Amor Eventos.
            </span>
          </label>

          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.acceptedPrivacy}
              onChange={(e) =>
                onChange({ ...formData, acceptedPrivacy: e.target.checked })
              }
              className="mt-1 w-4 h-4 accent-primary border-muted-border rounded cursor-pointer"
            />
            <span className="font-body text-sm sm:text-base text-on-surface-variant">
              Acepto la{" "}
              <Link href="/aviso-legal" className="text-primary underline">
                política de privacidad
              </Link>
              .
            </span>
          </label>

          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.consentDataProcessing}
              onChange={(e) =>
                onChange({
                  ...formData,
                  consentDataProcessing: e.target.checked,
                })
              }
              className="mt-1 w-4 h-4 accent-primary border-muted-border rounded cursor-pointer"
            />
            <span className="font-body text-sm sm:text-base text-on-surface-variant">
              Doy mi consentimiento para el uso de datos con fines adicionales y
              promociones personalizadas.
            </span>
          </label>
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

