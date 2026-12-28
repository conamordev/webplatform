"use client";

import React, { useRef, useState } from "react";
import { Gift } from "@/lib/auth-context";
import { ColorPaletteOption, EventDraft, FontStyleOption } from "./types";

export interface CheckoutPayload {
  gift: Gift;
  amount: number;
  mode: "total" | "partial";
}

interface PreviewGiftCheckoutViewProps {
  checkout: CheckoutPayload;
  draft: EventDraft;
  palette: ColorPaletteOption;
  fontId: FontStyleOption["id"];
  onBackToGifts: () => void;
  onBackToDetail: () => void;
}

export default function PreviewGiftCheckoutView({
  checkout,
  draft,
  palette,
  fontId,
  onBackToGifts,
  onBackToDetail,
}: PreviewGiftCheckoutViewProps) {
  const [paymentMethod, setPaymentMethod] = useState<"card" | "transfer">(
    "card"
  );
  const [fullName, setFullName] = useState("");
  const [receiptFileName, setReceiptFileName] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [completed, setCompleted] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const headingFontClass =
    fontId === "sans"
      ? "font-sans uppercase"
      : fontId === "italic"
        ? "font-serif italic"
        : "font-serif";

  const subtotal = checkout.amount > 0 ? checkout.amount : checkout.gift.targetPrice;
  const commission =
    draft.commissionPayer === "guests" ? Math.round(subtotal * 0.08 * 100) / 100 : 0;
  const total = subtotal + commission;

  const formatMoney = (val: number) =>
    `$${val.toLocaleString("es-MX", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })} MXN`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setCompleted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 900);
  };

  if (completed) {
    return (
      <div className="max-w-3xl mx-auto px-5 sm:px-8 pt-40 pb-24 text-center">
        <div className="bg-white border-2 border-accent-gold rounded-2xl p-10 sm:p-16 shadow-2xl space-y-6 relative">
          <div className="w-16 h-16 rounded-full bg-surface-container mx-auto flex items-center justify-center border border-accent-gold">
            <span
              className="material-symbols-outlined text-4xl"
              style={{ color: palette.primary }}
            >
              check_circle
            </span>
          </div>
          <h2
            className={`${headingFontClass} text-3xl sm:text-4xl font-bold`}
            style={{ color: palette.primary }}
          >
            ¡Gracias por tu regalo!
          </h2>
          <p className="font-body text-base sm:text-lg text-on-surface-variant max-w-lg mx-auto leading-relaxed">
            {fullName ? `${fullName}, tu ` : "Tu "}
            {checkout.mode === "total" ? "regalo completo" : "contribución"} por{" "}
            <strong className="text-on-surface">{checkout.gift.title}</strong> (
            <strong>{formatMoney(total)}</strong>) ha sido simulado con éxito en
            la vista previa.
          </p>
          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={onBackToGifts}
              className="px-10 py-4 rounded-xl text-white font-sans text-xs font-semibold uppercase tracking-[0.2em] shadow-xl hover:opacity-90 transition-all cursor-pointer"
              style={{ backgroundColor: palette.primary }}
            >
              Volver a Mesa de Regalos
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-8 md:px-16 lg:px-20 pt-36 md:pt-44 pb-20">
      {/* Top Breadcrumb */}
      <div className="mb-8 flex flex-wrap items-center gap-2 text-xs font-sans uppercase tracking-widest text-on-surface-variant/70">
        <button
          type="button"
          onClick={onBackToGifts}
          className="hover:text-primary transition-colors cursor-pointer"
        >
          Mesa de Regalos
        </button>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <button
          type="button"
          onClick={onBackToDetail}
          className="hover:text-primary transition-colors cursor-pointer"
        >
          {checkout.gift.title}
        </button>
        <span className="material-symbols-outlined text-xs">chevron_right</span>
        <span className="font-bold" style={{ color: palette.primary }}>
          Pago de Regalo
        </span>
      </div>

      <header className="mb-14 md:mb-16 text-center">
        <h1
          className={`${headingFontClass} text-4xl sm:text-5xl font-bold mb-4`}
          style={{ color: palette.primary }}
        >
          Pago de Regalo
        </h1>
        <div className="w-24 h-px bg-accent-gold mx-auto" />
      </header>

      <form
        id="preview-checkout-form"
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-start"
      >
        {/* Left: 3 Checkout Sections */}
        <div className="md:col-span-8 space-y-16 md:space-y-20">
          {/* 01 Información Personal */}
          <section>
            <div className="flex items-center gap-4 mb-6 sm:mb-8">
              <span className="font-serif text-3xl text-accent-gold italic font-semibold">
                01
              </span>
              <h2
                className="font-serif text-2xl sm:text-3xl font-semibold uppercase tracking-widest"
                style={{ color: palette.primary }}
              >
                Información Personal
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-6 p-6 sm:p-8 border-2 border-accent-gold rounded-xl bg-surface-container-low/60">
              <div className="flex flex-col gap-2">
                <label className="font-sans text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                  Nombre Completo
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="p. ej. Julianne Moore"
                  className="w-full rounded-xl border border-muted-border bg-white/70 px-4 py-3 text-sm font-body text-on-surface focus:border-accent-gold focus:ring-1 focus:ring-accent-gold focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-sans text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                  Documento Oficial (INE)
                </label>
                <input
                  type="text"
                  required
                  placeholder="Número de Identificación"
                  className="w-full rounded-xl border border-muted-border bg-white/70 px-4 py-3 text-sm font-body text-on-surface focus:border-accent-gold focus:ring-1 focus:ring-accent-gold focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-sans text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                  Correo Electrónico
                </label>
                <input
                  type="email"
                  required
                  placeholder="julianne@registro.com"
                  className="w-full rounded-xl border border-muted-border bg-white/70 px-4 py-3 text-sm font-body text-on-surface focus:border-accent-gold focus:ring-1 focus:ring-accent-gold focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-sans text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                  Teléfono Celular
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+52 000 000 0000"
                  className="w-full rounded-xl border border-muted-border bg-white/70 px-4 py-3 text-sm font-body text-on-surface focus:border-accent-gold focus:ring-1 focus:ring-accent-gold focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-2 sm:col-span-2">
                <label className="font-sans text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                  Dirección
                </label>
                <input
                  type="text"
                  required
                  placeholder="Nombre de calle y número"
                  className="w-full rounded-xl border border-muted-border bg-white/70 px-4 py-3 text-sm font-body text-on-surface focus:border-accent-gold focus:ring-1 focus:ring-accent-gold focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-sans text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                  País
                </label>
                <select
                  required
                  defaultValue="MX"
                  className="w-full rounded-xl border border-muted-border bg-white/70 px-4 py-3 text-sm font-body text-on-surface focus:border-accent-gold focus:ring-1 focus:ring-accent-gold focus:outline-none cursor-pointer"
                >
                  <option value="">Seleccionar país</option>
                  <option value="MX">México</option>
                  <option value="US">Estados Unidos</option>
                  <option value="ES">España</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label className="font-sans text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                  Estado / Ciudad
                </label>
                <div className="flex gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Estado"
                    className="w-1/2 rounded-xl border border-muted-border bg-white/70 px-4 py-3 text-sm font-body text-on-surface focus:border-accent-gold focus:ring-1 focus:ring-accent-gold focus:outline-none"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Ciudad"
                    className="w-1/2 rounded-xl border border-muted-border bg-white/70 px-4 py-3 text-sm font-body text-on-surface focus:border-accent-gold focus:ring-1 focus:ring-accent-gold focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* 02 Método de Pago */}
          <section>
            <div className="flex items-center gap-4 mb-6 sm:mb-8">
              <span className="font-serif text-3xl text-accent-gold italic font-semibold">
                02
              </span>
              <h2
                className="font-serif text-2xl sm:text-3xl font-semibold uppercase tracking-widest"
                style={{ color: palette.primary }}
              >
                Método de Pago
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row gap-5 mb-8">
              <label className="flex-1 cursor-pointer">
                <input
                  type="radio"
                  name="payment_method"
                  checked={paymentMethod === "card"}
                  onChange={() => setPaymentMethod("card")}
                  className="sr-only"
                />
                <div
                  className="p-5 sm:p-6 border-2 rounded-xl transition-all flex items-center gap-4"
                  style={
                    paymentMethod === "card"
                      ? {
                          borderColor: palette.primary,
                          backgroundColor: `${palette.primary}0D`,
                        }
                      : { borderColor: "#E8DFD3" }
                  }
                >
                  <span
                    className="material-symbols-outlined text-2xl"
                    style={{
                      color: palette.primary,
                      fontVariationSettings: "'FILL' 1",
                    }}
                  >
                    credit_card
                  </span>
                  <div>
                    <p
                      className="font-sans text-xs sm:text-sm font-semibold"
                      style={{ color: palette.primary }}
                    >
                      Tarjeta de Crédito/Débito
                    </p>
                    <p className="text-xs font-sans text-on-surface-variant">
                      Visa, Mastercard, AMEX
                    </p>
                  </div>
                </div>
              </label>

              <label className="flex-1 cursor-pointer">
                <input
                  type="radio"
                  name="payment_method"
                  checked={paymentMethod === "transfer"}
                  onChange={() => setPaymentMethod("transfer")}
                  className="sr-only"
                />
                <div
                  className="p-5 sm:p-6 border-2 rounded-xl transition-all flex items-center gap-4"
                  style={
                    paymentMethod === "transfer"
                      ? {
                          borderColor: palette.primary,
                          backgroundColor: `${palette.primary}0D`,
                        }
                      : { borderColor: "#E8DFD3" }
                  }
                >
                  <span
                    className="material-symbols-outlined text-2xl"
                    style={{
                      color: palette.primary,
                      fontVariationSettings: "'FILL' 1",
                    }}
                  >
                    account_balance
                  </span>
                  <div>
                    <p
                      className="font-sans text-xs sm:text-sm font-semibold"
                      style={{ color: palette.primary }}
                    >
                      Transferencia
                    </p>
                    <p className="text-xs font-sans text-on-surface-variant">
                      Depósito bancario directo
                    </p>
                  </div>
                </div>
              </label>
            </div>

            {paymentMethod === "card" ? (
              <div className="p-6 sm:p-8 border-2 border-accent-gold rounded-xl bg-surface-container-low/60">
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
                  <div className="flex flex-col gap-2 sm:col-span-2">
                    <label className="font-sans text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                      Número de Tarjeta
                    </label>
                    <input
                      type="text"
                      placeholder="0000 0000 0000 0000"
                      className="w-full rounded-xl border border-muted-border bg-white/70 px-4 py-3 text-sm font-body text-on-surface focus:border-accent-gold focus:ring-1 focus:ring-accent-gold focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                      Expiración
                    </label>
                    <input
                      type="text"
                      placeholder="MM/AA"
                      className="w-full rounded-xl border border-muted-border bg-white/70 px-4 py-3 text-sm font-body text-on-surface focus:border-accent-gold focus:ring-1 focus:ring-accent-gold focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                      CVV
                    </label>
                    <input
                      type="text"
                      placeholder="123"
                      className="w-full rounded-xl border border-muted-border bg-white/70 px-4 py-3 text-sm font-body text-on-surface focus:border-accent-gold focus:ring-1 focus:ring-accent-gold focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-2 sm:col-span-2">
                    <label className="font-sans text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                      Nombre del Titular
                    </label>
                    <input
                      type="text"
                      placeholder="Como aparece en la tarjeta"
                      className="w-full rounded-xl border border-muted-border bg-white/70 px-4 py-3 text-sm font-body text-on-surface focus:border-accent-gold focus:ring-1 focus:ring-accent-gold focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-2 sm:col-span-2">
                    <label className="font-sans text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                      País de Facturación
                    </label>
                    <input
                      type="text"
                      placeholder="México"
                      className="w-full rounded-xl border border-muted-border bg-white/70 px-4 py-3 text-sm font-body text-on-surface focus:border-accent-gold focus:ring-1 focus:ring-accent-gold focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-6 sm:p-8 border-2 border-accent-gold rounded-xl bg-surface-container-low/60">
                <div className="flex flex-col md:flex-row gap-8 lg:gap-12">
                  <div className="flex-1 space-y-4">
                    <h3
                      className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-wider"
                      style={{ color: palette.primary }}
                    >
                      Detalles Bancarios
                    </h3>
                    <div className="space-y-2 border-l-2 border-accent-gold pl-4 text-sm font-body">
                      <p>
                        <span className="font-bold">Banco:</span> BBVA México
                      </p>
                      <p>
                        <span className="font-bold">CLABE:</span> 0121 8000 1234
                        5678 97
                      </p>
                      <p>
                        <span className="font-bold">Referencia:</span>{" "}
                        CONAMOR-0926
                      </p>
                      <p>
                        <span className="font-bold">Beneficiario:</span> ConAmor
                        Eventos S.A. de C.V.
                      </p>
                    </div>
                  </div>

                  <div className="flex-1">
                    <label className="font-sans text-xs font-semibold uppercase tracking-wider text-on-surface-variant mb-2 block">
                      Subir Comprobante
                    </label>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".jpg,.jpeg,.png,.pdf"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) setReceiptFileName(file.name);
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full border-2 border-dashed border-accent-gold rounded-xl p-8 text-center bg-white/40 hover:bg-white/70 transition-all cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-accent-gold text-4xl block mb-2">
                        upload_file
                      </span>
                      <p className="font-sans text-xs font-semibold text-on-surface">
                        {receiptFileName
                          ? `Archivo: ${receiptFileName}`
                          : "Haz clic para subir o arrastra el comprobante"}
                      </p>
                      <p className="text-[10px] font-sans text-on-surface-variant mt-2">
                        JPG, PNG o PDF (Máx 5MB)
                      </p>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* 03 Dedicatoria */}
          <section>
            <div className="flex items-center gap-4 mb-6 sm:mb-8">
              <span className="font-serif text-3xl text-accent-gold italic font-semibold">
                03
              </span>
              <h2
                className="font-serif text-2xl sm:text-3xl font-semibold uppercase tracking-widest"
                style={{ color: palette.primary }}
              >
                Dedicatoria
              </h2>
            </div>

            <div className="p-6 sm:p-8 border-2 border-accent-gold rounded-xl bg-surface-container-low/60">
              <textarea
                rows={5}
                placeholder={`Escribe un mensaje lleno de amor para ${draft.displayTitle}...`}
                className="w-full rounded-xl border border-muted-border bg-white/70 px-4 py-3 text-sm sm:text-base font-body text-on-surface italic resize-none focus:border-accent-gold focus:ring-1 focus:ring-accent-gold focus:outline-none"
              />
            </div>
          </section>

          {/* Submit */}
          <div className="flex flex-col sm:flex-row items-center justify-end gap-6 pt-8 border-t border-muted-border">
            <button
              type="submit"
              disabled={processing}
              className="w-full sm:w-auto px-12 py-4 text-white rounded-xl font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] hover:opacity-90 transition-all shadow-2xl active:scale-95 cursor-pointer disabled:opacity-60"
              style={{ backgroundColor: palette.primary }}
            >
              {processing ? "Procesando..." : "SIGUIENTE"}
            </button>
          </div>
        </div>

        {/* Right: Sticky Order Summary */}
        <aside className="md:col-span-4 md:sticky md:top-36 space-y-8">
          <div className="p-6 sm:p-8 border-2 border-accent-gold rounded-xl bg-surface-container-low/60 space-y-6 shadow-xl">
            <h3
              className="font-serif text-2xl font-semibold border-b border-accent-gold/30 pb-4"
              style={{ color: palette.primary }}
            >
              Resumen del Pedido
            </h3>

            <div className="flex gap-4 items-center">
              <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 overflow-hidden rounded-xl border border-accent-gold/30">
                <img
                  alt={checkout.gift.title}
                  className="w-full h-full object-cover"
                  src={checkout.gift.image}
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-sans text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant">
                  {checkout.mode === "total"
                    ? "Regalo Completo"
                    : "Contribución al Registro"}
                </p>
                <p
                  className="font-serif text-lg sm:text-xl font-semibold line-clamp-2"
                  style={{ color: palette.primary }}
                >
                  {checkout.gift.title}
                </p>
                <p className="text-xs font-sans text-on-surface-variant mt-1">
                  Cantidad: 1
                </p>
              </div>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-accent-gold/30">
              <div className="flex justify-between font-sans text-xs sm:text-sm">
                <span className="uppercase tracking-wider text-on-surface-variant">
                  Subtotal
                </span>
                <span className="font-semibold">{formatMoney(subtotal)}</span>
              </div>

              {commission > 0 && (
                <div className="flex justify-between font-sans text-xs sm:text-sm">
                  <span className="uppercase tracking-wider text-on-surface-variant">
                    Comisión (8%)
                  </span>
                  <span className="font-semibold">
                    {formatMoney(commission)}
                  </span>
                </div>
              )}

              <div
                className="flex justify-between font-serif text-xl font-semibold pt-2 border-t border-muted-border/60"
                style={{ color: palette.primary }}
              >
                <span className="uppercase">Total</span>
                <span>{formatMoney(total)}</span>
              </div>

              <button
                type="submit"
                disabled={processing}
                className="w-full mt-6 px-8 py-4 text-white rounded-xl font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] hover:opacity-90 transition-all shadow-xl active:scale-95 cursor-pointer disabled:opacity-60"
                style={{ backgroundColor: palette.primary }}
              >
                {processing ? "Procesando..." : "CONTINUAR"}
              </button>
            </div>
          </div>
        </aside>
      </form>
    </div>
  );
}

