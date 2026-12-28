"use client";

import React, { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { EventData } from "@/lib/auth-context";

const HERO_BG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDEGfhBNwdPPXf40CUaFjlmf2CzNazd6Y6AmBmndQkAbebrNC_XtN1WIFne9tRKGD_8-1zN_rB8Zyf5mBZUlj853vGUP5x4laR7J-p9NjGEJVq7BjFWzOJkOxpqfO6jpLNccaZRLgX08-AlaxUiY48hDKr-nPVFGix46KD1LTRcHAnZfdRNjNekWNX5K-pP-5GLU_74xqWXaEeLsfZ-cvRu8ICSClpkch-X4TQs2QK-ETFl9mIbbGcFbZu76-xuwwqGh2mqHsFfG3w";

const CELEBRATION_CARDS: {
  type: EventData["type"];
  title: string;
  subtitle: string;
  image: string;
}[] = [
  {
    type: "Boda",
    title: "Boda",
    subtitle: "Tradición y Elegancia",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD4Hhw1EMV6Cq0G1IfROZV_dKovmn2oZtPm19ig1Z9nUy9j7TIKpb896tTb_s0DqhArEZQM_ez3TTHVYsxiTS4Pi4t3BohraxiqUXISvfS8NmzM4k8_qLOxLTN9hV2Gpc8T60QfC_sYk4DxU5hcz62dF2Yr8nImpMRObC3upUVMWBZH_bGwVmv2Qto0V_j7rtbi_HMDTiSKE-JdsgtOXx_i9fb6ra4DJjY8hFEvhzaO5l9ZpJXn_MgpOJA7TAREwIH_lUH4JxVLO1A",
  },
  {
    type: "Baby Shower",
    title: "Baby Shower",
    subtitle: "Nuevos Comienzos",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuD7J_XHGi_WMDIsfsUaNIGFsx9Y4Rt7uAZmBqp8zu09Ghhc1UhLd27Er_o7im9s9citBawU1AGYyXisdJ6tXh1-IKVzOXD3EfKeaWF8Mpien7WtrnJm0r14uDdc70x6XW2x7qKsrd8h73LET7kvniFIGFYplWmlxtfrPXhtD4AKFwwN0OyDe8E8DdxIu7keStP7uY1Mtdr44zeHbzxGWt4sEs7OIEYxSkZ-cigqMwEKWXdODHv_IbqxLDc_I0jambrusUBAmI0kMNo",
  },
  {
    type: "Cumpleaños",
    title: "Cumpleaños",
    subtitle: "Hitos Inolvidables",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCHCV4gz7B46Ht_NWIW4mK-gHUOArxA0H9kyM17JZg7plnuXRuHaB6bNMxlmlPvKIiatVUR1i5cZgBQbnjmdSchgmtHt7dnYEZZ5AcNTfDX3ADgUyp_SjWcBavPGyJ_a6kr6ll5m5-WGMarJA_4hoaFmwtVzuwk5zegLRNuusD_Q9rkyR8k5_O7yrYR484oBjI8VG8DWyI6TwDfPG5ag0ZdnxVwq1vIg5pCKj2N5H2E1mDpHi93UFhZKwfpLTsXLn-Ge23k2oN7CjA",
  },
  {
    type: "Bautizo",
    title: "Bautizos",
    subtitle: "Luz y Bendición",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85",
  },
  {
    type: "Aniversario",
    title: "Aniversarios",
    subtitle: "Años de Historia",
    image:
      "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=85",
  },
  {
    type: "Graduación",
    title: "Graduaciones",
    subtitle: "Logros que Inspiran",
    image:
      "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1200&q=85",
  },
  {
    type: "Otro",
    title: "Otra celebración",
    subtitle: "Momentos a Medida",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC3yBwWQIswr9DsVPBPl_1JsyF03C4MZ5mwiyMG1TauY9cTpgvmmJv7Ytzso117E4K8YDn79FH-EDEyEE9AnImDjudl-pR68cVb72_gt_8kD47EX02vp-iviawxlCXsmi9SWl9dgZ1C03YuwxTOLXpbE2JoIEtzO4uDKILADsxX3PgcakdkJjPOKLujZ4QVQmCZf3QvRlo3rsp7p4CltRhr7ExdSbjeFO3B5wLNRMhL5wxA8K13vOS6jqveagMe4EkTAgxXKforPws",
  },
];

// 3 copias para permitir desplazamiento infinito fluido en ambas direcciones
const INFINITE_CARDS = [
  ...CELEBRATION_CARDS,
  ...CELEBRATION_CARDS,
  ...CELEBRATION_CARDS,
];

export default function CrearEventoPage() {
  const router = useRouter();
  const carouselRef = useRef<HTMLDivElement>(null);
  const isAdjustingRef = useRef(false);

  // Posicionar inicialmente en el bloque central para permitir scroll infinito arriba y abajo
  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;
    const singleSetHeight = el.scrollHeight / 3;
    el.scrollTop = singleSetHeight;
  }, []);

  const handleInfiniteScroll = () => {
    const el = carouselRef.current;
    if (!el || isAdjustingRef.current) return;

    const singleSetHeight = el.scrollHeight / 3;
    if (singleSetHeight <= 0) return;

    if (el.scrollTop <= singleSetHeight * 0.25) {
      isAdjustingRef.current = true;
      el.scrollTop += singleSetHeight;
      requestAnimationFrame(() => {
        isAdjustingRef.current = false;
      });
    } else if (el.scrollTop >= singleSetHeight * 1.75) {
      isAdjustingRef.current = true;
      el.scrollTop -= singleSetHeight;
      requestAnimationFrame(() => {
        isAdjustingRef.current = false;
      });
    }
  };

  const handleStepScroll = (delta: number) => {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollBy({ top: delta, behavior: "smooth" });
  };

  const handleSelectCelebration = (eventType: EventData["type"]) => {
    router.push(
      `/crear-evento/configuracion?tipo=${encodeURIComponent(eventType)}`
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface overflow-x-hidden relative">
      <Navbar />

      <main className="flex-1 relative">
        {/* Immersive Hero Section: Elige tu celebración */}
        <section className="relative min-h-screen flex flex-col md:flex-row items-center overflow-hidden transition-all duration-1000 ease-out">
          {/* Hero Background Image */}
          <div className="absolute inset-0 z-0">
            <img
              alt="Fondo editorial Con Amor Eventos"
              className="w-full h-full object-cover object-center"
              src={HERO_BG}
            />
          </div>

          <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-8 md:px-16 lg:px-20 flex flex-col md:flex-row items-center justify-between gap-10 md:gap-8 min-h-screen pt-32 pb-12">
            {/* Left Side: Title (Playfair Display) */}
            <div className="w-full md:w-1/2 p-8 sm:p-10 md:p-12 rounded-xl relative">
              <div
                aria-hidden="true"
                className="absolute inset-4 border-2 border-accent-gold rounded-xl pointer-events-none z-10"
              />
              <h1 className="font-serif font-bold text-5xl sm:text-6xl lg:text-[80px] leading-[1.05] mb-6 drop-shadow-lg text-accent-gold relative z-20">
                Elige tu celebración.
              </h1>
            </div>

            {/* Right Side: Infinite Vertical Scrollable Carousel */}
            <div className="w-full md:w-[460px] lg:w-[480px] h-[520px] sm:h-[580px] md:h-[780px] relative flex items-center gap-3 sm:gap-4">
              {/* Up / Down Controls */}
              <div className="flex flex-col gap-4 z-30 shrink-0">
                <button
                  type="button"
                  aria-label="Desplazar hacia arriba"
                  onClick={() => handleStepScroll(-266)}
                  className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-accent-gold/60 bg-black/25 backdrop-blur-md text-accent-gold hover:bg-accent-gold/20 hover:border-accent-gold transition-all duration-300 shadow-lg group cursor-pointer"
                >
                  <span className="material-symbols-outlined transition-transform duration-300 group-hover:-translate-y-0.5">
                    expand_less
                  </span>
                </button>
                <button
                  type="button"
                  aria-label="Desplazar hacia abajo"
                  onClick={() => handleStepScroll(266)}
                  className="flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-accent-gold/60 bg-black/25 backdrop-blur-md text-accent-gold hover:bg-accent-gold/20 hover:border-accent-gold transition-all duration-300 shadow-lg group cursor-pointer"
                >
                  <span className="material-symbols-outlined transition-transform duration-300 group-hover:translate-y-0.5">
                    expand_more
                  </span>
                </button>
              </div>

              {/* Infinite Vertical Track */}
              <div className="relative flex-1 h-full min-w-0">
                <div className="absolute -top-1 left-0 right-0 h-14 bg-gradient-to-b from-background/25 to-transparent pointer-events-none z-20" />
                <div
                  ref={carouselRef}
                  onScroll={handleInfiniteScroll}
                  className="h-full overflow-y-auto space-y-4 pr-2 snap-y snap-mandatory"
                >
                  {INFINITE_CARDS.map((card, index) => (
                    <button
                      key={`${card.type}-${index}`}
                      type="button"
                      onClick={() => handleSelectCelebration(card.type)}
                      className="group relative h-[210px] md:h-[250px] w-full flex-shrink-0 snap-start overflow-hidden border border-white/20 hover:border-accent-gold cursor-pointer transition-all duration-500 hover:scale-[1.01] rounded-xl text-left block shadow-2xl"
                    >
                      <img
                        alt={card.title}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        src={card.image}
                      />
                      <div className="absolute bottom-0 left-0 p-6 w-full backdrop-blur-[4px] bg-black/35">
                        <h3 className="font-serif text-2xl md:text-3xl font-semibold mb-1 text-accent-gold">
                          {card.title}
                        </h3>
                        <p className="font-sans text-xs font-medium opacity-85 uppercase tracking-widest text-accent-gold">
                          {card.subtitle}
                        </p>
                      </div>
                      <div
                        aria-hidden="true"
                        className="absolute inset-4 border-2 border-accent-gold rounded-xl pointer-events-none z-10"
                      />
                    </button>
                  ))}
                </div>
                <div className="absolute -bottom-1 left-0 right-0 h-14 bg-gradient-to-t from-background/25 to-transparent pointer-events-none z-20" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
