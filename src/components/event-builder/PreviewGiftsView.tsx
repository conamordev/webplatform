"use client";

import React, { useMemo, useState } from "react";
import { Gift } from "@/lib/auth-context";
import { ColorPaletteOption, FontStyleOption } from "./types";
import { CheckoutPayload } from "./PreviewGiftCheckoutView";

const SUGGESTED_GIFTS: Gift[] = [
  {
    id: "suggested_1",
    title: "Cubertería de Plata",
    description:
      "Juego editorial de cubertería fina en plata para acompañar nuestras primeras cenas especiales en casa.",
    category: "Hogar",
    targetPrice: 12400,
    currentAmount: 0,
    isFreeAmount: false,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDImXdZWqhmauD2ePy2v4SsQgU3phhcs9QjffQyyqTetO57xj53O0H-hYuUHCWxDnluCsnIC07_e2wy2fqxQd46IfQfV7unfIIYVtrj5dqdavT1wo-QEASMyrN0qC8ROrZZQy85HA3jED2CqDjmiwhGsMRTTj3INf5sPtdCVV0pfNDl2XsKqsFhWVWVHfQVmqFMMC1D3Nqvnf-3nXzU213AguxIHiBaupVyHOma5HTuUg90_YMh5pv6gDmLFw7G6XncZycDISGudEU",
  },
  {
    id: "suggested_2",
    title: "Experiencia Gastronómica",
    description:
      "Cena degustación de autor con maridaje de vinos en un restaurante inolvidable durante nuestra luna de miel.",
    category: "Experiencias",
    targetPrice: 5200,
    currentAmount: 0,
    isFreeAmount: false,
    image:
      "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: "suggested_3",
    title: "Pieza de Arte",
    description:
      "Obra contemporánea seleccionada con intención para dar carácter y alma a nuestro nuevo hogar.",
    category: "Hogar",
    targetPrice: 24000,
    currentAmount: 0,
    isFreeAmount: false,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAzcyLC8fHGbwt0gUOPfcmvfcdiWT8uaL_T16XwBALAEfVYTqmNC8PUhecrmMv0uq3bCCUyg3iel1tF3ozmElFPGYU4BzX5782UGHvyo2SBknjni31dGpPp4yUD3T9yEP04sZ6M9z4_UFWgY-8l0W88DMIq87u00znebfp-jUCWE9JcA_rEf9i3CHAdlnmrizSeXf0nP5ALrAR4us0ZsoHDOECJ2Uc1vo8RnIbVeDFIrfywhDpFKO90j1y1RcmgTsSTLhvNMQ5bcVA",
  },
];

interface PreviewGiftsViewProps {
  gifts: Gift[];
  selectedGift: Gift | null;
  onSelectGift: (gift: Gift | null) => void;
  onProceedToCheckout: (payload: CheckoutPayload) => void;
  onGoToEvento: () => void;
  palette: ColorPaletteOption;
  fontId: FontStyleOption["id"];
}

export default function PreviewGiftsView({
  gifts,
  selectedGift,
  onSelectGift,
  onProceedToCheckout,
  onGoToEvento,
  palette,
  fontId,
}: PreviewGiftsViewProps) {
  const [categoryFilter, setCategoryFilter] = useState("Todas");
  const [priceFilter, setPriceFilter] = useState("Todos");
  const [giftMode, setGiftMode] = useState<"total" | "partial">("partial");
  const [partialAmount, setPartialAmount] = useState("");
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const headingFontClass =
    fontId === "sans"
      ? "font-sans uppercase"
      : fontId === "italic"
        ? "font-serif italic"
        : "font-serif";

  const filteredGifts = useMemo(() => {
    return gifts.filter((g) => {
      const matchesCat =
        categoryFilter === "Todas" || g.category === categoryFilter;
      let matchesPrice = true;
      if (priceFilter === "0-1000") matchesPrice = g.targetPrice <= 1000;
      else if (priceFilter === "1000-5000")
        matchesPrice = g.targetPrice > 1000 && g.targetPrice <= 5000;
      else if (priceFilter === "5000+") matchesPrice = g.targetPrice > 5000;
      return matchesCat && matchesPrice;
    });
  }, [gifts, categoryFilter, priceFilter]);

  const handlePreviewGiftAction = (mode: "total" | "partial") => {
    if (!selectedGift) return;
    if (mode === "total") {
      onProceedToCheckout({
        gift: selectedGift,
        amount: selectedGift.targetPrice,
        mode: "total",
      });
      return;
    }
    const amount = Number(partialAmount) || 0;
    if (amount <= 0) {
      setFeedbackMsg(
        "Ingresa un monto mayor a $0 para continuar con tu contribución."
      );
      setTimeout(() => setFeedbackMsg(null), 4000);
      return;
    }
    onProceedToCheckout({
      gift: selectedGift,
      amount,
      mode: "partial",
    });
  };

  /* ========================================================= */
  /* DETAIL VIEW: DETALLE DE REGALO                            */
  /* ========================================================= */
  if (selectedGift) {
    const fromEvent = gifts.filter((g) => g.id !== selectedGift.id);
    const seenIds = new Set([selectedGift.id, ...fromEvent.map((g) => g.id)]);
    const fallbackSuggestions = SUGGESTED_GIFTS.filter(
      (s) => !seenIds.has(s.id)
    );
    const otherGifts = [...fromEvent, ...fallbackSuggestions].slice(0, 3);

    return (
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 md:px-16 lg:px-20 pt-36 md:pt-44 pb-20">
        {/* Breadcrumb */}
        <nav className="flex flex-wrap items-center gap-2 text-xs font-sans uppercase tracking-widest text-on-surface-variant/65 mb-10 md:mb-12">
          <button
            type="button"
            onClick={onGoToEvento}
            className="hover:text-primary transition-colors cursor-pointer"
          >
            Evento
          </button>
          <span className="material-symbols-outlined text-xs">
            chevron_right
          </span>
          <button
            type="button"
            onClick={() => {
              setFeedbackMsg(null);
              onSelectGift(null);
            }}
            className="hover:text-primary transition-colors cursor-pointer"
          >
            Mesa de Regalos
          </button>
          <span className="material-symbols-outlined text-xs">
            chevron_right
          </span>
          <span
            className="font-bold"
            style={{ color: palette.primary }}
          >
            {selectedGift.title}
          </span>
        </nav>

        {/* Asymmetrical Split Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left Side: Editorial Image */}
          <div className="md:col-span-7 md:sticky md:top-32">
            <div className="relative p-2 rounded-2xl bg-white shadow-2xl overflow-hidden group">
              <div className="absolute inset-4 border-2 border-accent-gold rounded-xl pointer-events-none z-10" />
              <img
                alt={selectedGift.title}
                className="w-full aspect-[4/5] object-cover rounded-xl transition-transform duration-700 group-hover:scale-105"
                src={selectedGift.image}
              />
            </div>
            <div className="mt-8 flex items-center gap-4 opacity-70">
              <span
                className="h-px w-12"
                style={{ backgroundColor: palette.primary }}
              />
              <p
                className="text-xs font-sans uppercase tracking-[0.2em]"
                style={{ color: palette.primary }}
              >
                Detalle Exclusivo
              </p>
            </div>
          </div>

          {/* Right Side: Content */}
          <div className="md:col-span-5 flex flex-col">
            <header className="mb-10">
              <h1
                className={`${headingFontClass} text-4xl sm:text-5xl lg:text-[56px] font-bold leading-tight mb-4`}
                style={{ color: palette.primary }}
              >
                {selectedGift.title}
              </h1>
              <div className="w-24 h-1 bg-accent-gold mb-8" />
              <p className="font-serif text-xl sm:text-2xl text-on-surface-variant italic">
                Para las nuevas aventuras que nos esperan.
              </p>
            </header>

            <section className="mb-10 border-l-2 border-muted-border pl-6 sm:pl-8 py-2">
              <h3 className="font-sans text-xs font-semibold uppercase tracking-widest text-accent-gold mb-3">
                Historia del Regalo
              </h3>
              <p className="font-body text-base sm:text-lg text-on-surface leading-relaxed">
                {selectedGift.description ||
                  "Un detalle pensado con cariño para acompañarnos en esta nueva etapa que estamos por comenzar juntos."}
              </p>
            </section>

            {/* Interactive Contribution Box */}
            <div className="bg-surface-container-low p-6 sm:p-8 rounded-xl border border-muted-border mb-10 shadow-lg">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <p className="font-sans text-xs uppercase tracking-wider text-on-surface-variant">
                    Valor Total
                  </p>
                  <p
                    className="font-serif text-3xl font-semibold"
                    style={{ color: palette.primary }}
                  >
                    {selectedGift.isFreeAmount
                      ? "Contribución Libre"
                      : `$${selectedGift.targetPrice.toLocaleString("es-MX")} MXN`}
                  </p>
                </div>
                <span className="material-symbols-outlined text-accent-gold text-4xl">
                  redeem
                </span>
              </div>

              {feedbackMsg && (
                <div className="mb-5 p-3.5 rounded-xl bg-white border border-accent-gold text-xs font-sans text-primary text-center">
                  {feedbackMsg}
                </div>
              )}

              <div className="space-y-5">
                {!selectedGift.isFreeAmount && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setGiftMode("total");
                        handlePreviewGiftAction("total");
                      }}
                      className={`w-full py-4 font-sans text-xs font-semibold tracking-widest uppercase transition-all rounded-xl cursor-pointer ${
                        giftMode === "total"
                          ? "text-white shadow-lg"
                          : "bg-transparent border"
                      }`}
                      style={
                        giftMode === "total"
                          ? { backgroundColor: palette.primary }
                          : {
                              borderColor: palette.primary,
                              color: palette.primary,
                            }
                      }
                    >
                      REGALAR TOTAL
                    </button>

                    <div className="flex items-center gap-4">
                      <div className="h-px flex-grow bg-muted-border" />
                      <span className="text-xs font-sans text-on-surface-variant italic">
                        o
                      </span>
                      <div className="h-px flex-grow bg-muted-border" />
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-xs font-sans uppercase tracking-widest text-on-surface-variant mb-2">
                    Monto a contribuir
                  </label>
                  <div className="relative">
                    <span
                      className="absolute left-0 top-1/2 -translate-y-1/2 font-bold text-xl"
                      style={{ color: palette.primary }}
                    >
                      $
                    </span>
                    <input
                      type="number"
                      min={1}
                      value={partialAmount}
                      onFocus={() => setGiftMode("partial")}
                      onChange={(e) => {
                        setGiftMode("partial");
                        setPartialAmount(e.target.value);
                      }}
                      placeholder="0.00"
                      className="w-full bg-transparent border-0 border-b border-muted-border pl-6 py-3 focus:outline-none focus:border-primary font-serif text-3xl"
                      style={{ color: palette.primary }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => handlePreviewGiftAction("partial")}
                    className="w-full py-4 text-white font-sans text-xs font-semibold tracking-widest uppercase hover:opacity-90 transition-all rounded-xl mt-6 shadow-lg cursor-pointer"
                    style={{ backgroundColor: palette.primary }}
                  >
                    CONTRIBUIR
                  </button>
                </div>
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 py-8 border-t border-muted-border">
              {[
                { icon: "verified_user", label: "Seguro" },
                { icon: "loyalty", label: "Boutique" },
                { icon: "card_giftcard", label: "Personal" },
              ].map((feat) => (
                <div key={feat.label} className="text-center">
                  <span
                    className="material-symbols-outlined mb-2 block"
                    style={{ color: palette.primary }}
                  >
                    {feat.icon}
                  </span>
                  <p className="font-sans text-xs uppercase tracking-wider">
                    {feat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Featured Other Gifts */}
        {otherGifts.length > 0 && (
          <section className="mt-28 md:mt-36">
            <div className="flex items-center gap-6 mb-12 md:mb-16">
              <h2
                className={`${headingFontClass} text-3xl sm:text-4xl font-bold`}
                style={{ color: palette.primary }}
              >
                Otros Regalos Destacados
              </h2>
              <div className="flex-grow h-px bg-muted-border" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
              {otherGifts.map((item, idx) => (
                <div
                  key={item.id}
                  className={`group relative overflow-hidden h-[460px] w-full rounded-xl text-left shadow-2xl ${
                    idx === 1 ? "md:mt-8" : ""
                  }`}
                >
                  <img
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    src={item.image}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <div className="floating-gold-frame rounded-xl" />
                  <div className="absolute inset-0 flex flex-col justify-end p-8 text-center text-white z-30">
                    <h3 className="font-serif text-2xl font-semibold mb-2 drop-shadow-md">
                      {item.title}
                    </h3>
                    <p className="font-sans text-xs font-semibold text-accent-gold tracking-[0.2em] uppercase mb-5">
                      {item.isFreeAmount
                        ? "Contribución Libre"
                        : `$${item.targetPrice.toLocaleString("es-MX")} MXN`}
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          onProceedToCheckout({
                            gift: item,
                            amount: item.targetPrice || 1000,
                            mode: item.isFreeAmount ? "partial" : "total",
                          });
                        }}
                        className="bg-white/15 backdrop-blur-sm border border-white/35 text-white py-2.5 px-6 text-[11px] font-sans font-bold uppercase tracking-widest hover:bg-white hover:text-primary transition-all duration-300 rounded-full cursor-pointer"
                      >
                        {item.isFreeAmount ? "Contribuir" : "Regalar"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setFeedbackMsg(null);
                          setPartialAmount("");
                          onSelectGift(item);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="bg-accent-gold/90 text-ink-black py-2.5 px-6 text-[11px] font-sans font-bold uppercase tracking-widest hover:bg-white hover:text-primary transition-all duration-300 rounded-full cursor-pointer"
                      >
                        Ver regalo
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  /* ========================================================= */
  /* LIST VIEW: MESA DE REGALOS                                */
  /* ========================================================= */
  return (
    <div className="max-w-[1280px] mx-auto px-5 sm:px-8 md:px-16 lg:px-20 pt-36 md:pt-40 pb-20">
      {/* Hero Header */}
      <section className="text-center mb-14 md:mb-16 relative">
        <div className="inline-block mb-6">
          <svg
            className="w-12 h-12 mx-auto fill-none stroke-[2]"
            style={{ stroke: palette.primary }}
            viewBox="0 0 100 100"
          >
            <path d="M50 85c-20-15-40-30-40-50 0-10 8-18 18-18 8 0 16 5 22 12 6-7 14-12 22-12 10 0 18 8 18 18 0 20-20 35-40 50z" />
          </svg>
        </div>
        <h1
          className={`${headingFontClass} text-4xl sm:text-5xl font-bold mb-4`}
          style={{ color: palette.primary }}
        >
          Mesa de Regalos
        </h1>
        <p className="font-body text-base sm:text-xl text-on-surface-variant max-w-2xl mx-auto italic leading-relaxed">
          Tu presencia es nuestro mayor regalo, pero si deseas tener un detalle
          con nosotros, aquí encontrarás algunas sugerencias.
        </p>
      </section>

      {/* Filtering Section */}
      <section className="flex flex-wrap items-center justify-between gap-6 mb-12 py-6 border-y border-muted-border">
        <div className="flex flex-wrap items-center gap-4">
          <span
            className="text-xs font-sans font-semibold uppercase tracking-widest"
            style={{ color: palette.primary }}
          >
            Filtrar por:
          </span>

          <div className="relative">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="appearance-none bg-transparent border border-accent-gold px-5 py-2 pr-10 text-xs font-sans font-semibold focus:outline-none focus:border-primary uppercase tracking-widest cursor-pointer"
            >
              <option value="Todas">Categoría</option>
              <option value="Hogar">Hogar</option>
              <option value="Luna de Miel">Luna de Miel</option>
              <option value="Experiencias">Experiencias</option>
              <option value="Aporte Libre">Aporte Libre</option>
              <option value="Electrodomésticos">Electrodomésticos</option>
            </select>
            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-accent-gold">
              expand_more
            </span>
          </div>

          <div className="relative">
            <select
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value)}
              className="appearance-none bg-transparent border border-accent-gold px-5 py-2 pr-10 text-xs font-sans font-semibold focus:outline-none focus:border-primary uppercase tracking-widest cursor-pointer"
            >
              <option value="Todos">Rango de Precio</option>
              <option value="0-1000">$0 - $1,000</option>
              <option value="1000-5000">$1,000 - $5,000</option>
              <option value="5000+">$5,000+</option>
            </select>
            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-accent-gold">
              expand_more
            </span>
          </div>
        </div>

        <div className="text-xs font-sans text-on-surface-variant italic">
          Mostrando {filteredGifts.length}{" "}
          {filteredGifts.length === 1
            ? "artículo seleccionado"
            : "artículos seleccionados"}
        </div>
      </section>

      {/* Gift Grid */}
      {filteredGifts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGifts.map((gift) => (
            <div
              key={gift.id}
              className="group relative overflow-hidden h-[520px] editorial-container rounded-xl text-left w-full shadow-2xl"
            >
              <img
                alt={gift.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 rounded-xl"
                src={gift.image}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
              <div className="floating-gold-frame rounded-xl" />
              <div className="absolute inset-0 flex flex-col justify-end p-8 sm:p-10 text-center text-white z-30">
                <h3 className="font-serif text-[26px] sm:text-[28px] font-semibold mb-2 drop-shadow-md">
                  {gift.title}
                </h3>
                <p className="font-sans text-xs font-semibold text-accent-gold tracking-[0.2em] uppercase mb-6">
                  {gift.isFreeAmount
                    ? "Contribución Libre"
                    : `$${gift.targetPrice.toLocaleString("es-MX")} MXN`}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onProceedToCheckout({
                        gift,
                        amount: gift.targetPrice || 1000,
                        mode: gift.isFreeAmount ? "partial" : "total",
                      });
                    }}
                    className="bg-white/15 backdrop-blur-sm border border-white/35 text-white py-2.5 px-6 text-[11px] font-sans font-bold uppercase tracking-widest hover:bg-white hover:text-primary transition-all duration-300 rounded-full cursor-pointer"
                  >
                    {gift.isFreeAmount ? "Contribuir" : "Regalar"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectGift(gift);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="bg-accent-gold/90 text-ink-black py-2.5 px-6 text-[11px] font-sans font-bold uppercase tracking-widest hover:bg-white hover:text-primary transition-all duration-300 rounded-full cursor-pointer"
                  >
                    Ver regalo
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 px-6 bg-surface-container-low rounded-2xl border border-dashed border-accent-gold space-y-4">
          <p className="font-body text-on-surface-variant italic">
            No hay regalos que coincidan con esos filtros.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategoryFilter("Todas");
              setPriceFilter("Todos");
            }}
            className="px-6 py-2.5 rounded-full bg-primary text-white font-sans text-xs uppercase tracking-widest font-semibold cursor-pointer"
          >
            Mostrar todos
          </button>
        </div>
      )}
    </div>
  );
}

