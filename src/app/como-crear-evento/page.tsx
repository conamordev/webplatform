"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const HERO_BG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCKFdVJITYeQfiTotbG3MsP95ZhgxLlz4ilMUnPjWagNqEIy8CxKbGaAXljKubEcm4N_-myirFSaB7SL_RKCm_3u2E6Y4OdWfyI1SA8O0hE_tq5Pt2dDUMjhbrMMDnawoizVmyhe1VGyMdkQcDpZ85RbSmUkv_1_NBY-EzRqSlYUQo8qMjXHJ9qPkMJQ6UoNuEgMRSuOteNrgiUrZCNkzlC7_Osu48ZflnC_HV2ziR2zDMnG08lfn1vFaFaLK_-B3FuCb65sJMUyjg";

const HERO_CARDS = [
  {
    label: "01 / MOMENTOS",
    alt: "Boda Jardín",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBAuJ_gUGrIRP00-fvp8PjOCSgQbnrwc9YE6KNfRxbQ94UqjZNjd8jDigTC_CYrpHUGudXFLREK16bRHUkZ9NhW1biiapueZeopUnVSBm97TRKUEVagnv_xS-YM1rucQqcY9fOmf6pQBR3NBxB4rEZYFr2eBpDJIctgHJYPCU9vUfhZ1a-U1tv5zeltqFTuvevMnONjhRovXv8dK_REH17KxD_apugBn5d5uHYRzky_zS2Rvt2QgvGVkjiifRRQqEXFpu2pEwUVweY",
    offset: false,
  },
  {
    label: "02 / DETALLES",
    alt: "Banquete Lujo",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuA1p-laUAR3UlQRRnB4HCrO1TQjbBoGNTI8hI23Y8A95FpxzsyZZgrx38d-s-5-opB-7g5_FBR-4E0qVYXHXPus-fKTf3-70wuss5GlxWGLDZd5a4Md_psVM75nF1xprybABfbjp2bH6wLUYZdVD-_I8H3kIepfoMlKMWytpq4KVKe-mxV6cIeOfhfCZHFcZvR5kRurtTGV6PLoFGI3rqWV3OssEgxyUlyprwyPjgG4MJDpYdq6kkF7utTFQxsYe5x_lRuTjieHuds",
    offset: true,
  },
  {
    label: "03 / EMOCIÓN",
    alt: "Celebración",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCyK1SZzOBCTNIY4waJ-EgZpf-HWORngVlFdNXDkho_NV5FR5-Gciq85ingBRYD8jk5Bm0Hqid73GBpn5XIt7-9F1vWTWipUL8w1FCeGpakMr6qHVmieGtQC3tQiRvYhWf5YJpBWx31XB_L62qWPEUGMEhG5DgEEFUfrUaVn8qpm-6zg6HOx7jQSjYI2S2nU9PpoD2TCYzDkghkn-OJC1lGCaUO6aD8o1n1f4STXG_-JDp4tCQ1kuimw77IJAMAT-LUBGThCZ7GJwo",
    offset: false,
  },
];

const STEPS = [
  {
    shortNum: "1",
    num: "01",
    title: "Regístrate en la app",
    desc: "Únete a nuestra comunidad exclusiva diseñada para anfitriones que buscan la excelencia. Accede a herramientas profesionales de planificación que transformarán tu visión en una realidad impecable desde el primer clic.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCzazn9mhUmJwPzsywg3dPcunE8ffp05NT0L4jEzG2adUsgfudZpW2US1sz5t5rocs31u-gNWrsE-qy8TSIyDEvic_6Eafn4ItGwuRhxHStcInNTBiE0BxIQw6nz6l8Q6HwOAttFm6IlZ5n88wh08kvPYgiYrjb3s1TQamAIorrpj4Q4jipzdlzgF6nwvM2R_rbnE2xNzEcnv62uve5B3EAvUTVQyKR0JejeRa_UW8xPwlw_CFvzd0tWuhk1iTwIbaGfDTxnF1jjCw",
  },
  {
    shortNum: "2",
    num: "02",
    title: "Selecciona tu tipo de evento",
    desc: "Personalizamos el entorno digital según la naturaleza de tu celebración. Ya sea una boda íntima en un jardín o una gala corporativa de gran escala, nuestra plataforma se adapta a cada detalle estético y logístico.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBVyCYFF-jZJvPr6nB-tCe8gynJgp1vElrKY4oBoa5XzyxXGaRRc45wGgQUttsKwAzLMIA6b83ez-ZvcigFp15LJ6N_WB6n9cb032B9Usrm9lIg2mbg7KO1Jhhd5Pv8cSp6FYMozlqQL9tCP92ORzKIpxKS5IY-MzjssHXMCgFN0KQPewO02OYnlXJ4Fr21e3YxX8iHZyzGqjLpfMzgpbXfEpRqDXYxwSUP1e3gfgGUVaaw7ndHxvf0UA2tuGDhTRs84Q-r3QcMh7Y",
  },
  {
    shortNum: "3",
    num: "03",
    title: "Configura tu evento",
    desc: "Define fechas, locaciones y preferencias estéticas únicas con nuestro configurador de alta gama. Gestiona proveedores, presupuestos y cronogramas con la precisión que solo una herramienta de lujo puede ofrecer.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAH7QA96bx1BPWDjxoDAtKN1yxX7bfcEy7lIiKRTyYrtuNUotocSZZp--afXhvc7lWf0mmHSY76iJu-gt2jabWkIzOg2GDa9EfXWO1407ZJ3KcIvS1oA9A4ZrJ0L0Jh5JGllm-Q37Q3xxHnuJK60fEJljKOcsgwlqQmTSbzjn3yb8SZiy4ut_nJ4z9OqahkxpMJs3LVupAzx12PO390oMAaWtYSwjNROfnBmVZfWBYJuqrbRklnVaRZ3x0is88zcv5xNd4oeJqqe88",
  },
  {
    shortNum: "4",
    num: "04",
    title: "Mesa de regalos",
    desc: "Selecciona artículos de lujo y experiencias exclusivas para tus invitados. Nuestra lista de regalos curada permite que tus seres queridos contribuyan a momentos significativos con la elegancia que caracteriza a Con Amor Eventos.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCgcikiUdwDWJBeKMieKC9gKth43qeoabG8AuQvNDKF0pLV-86PL1CPDvnl6BnejyESHe-PlPKJDUIOOkIi7rku8Ns53XQKx7chbxORAVBkTbfgF3k-4vTBOMpu2YPysGOFxpS-Wb4oE_MdiRJ5SnZyIrrH_Q8DFetZInOwysPo2lFf_cXd02RoNBLDfJs1FBJcMVYPkk_Wu77X48EWqAdMg1sP_8x9OZV2F_spJqNOOyPNOy0VixLH82Todzfmrwg9Ibcrx4bAj38",
  },
  {
    shortNum: "5",
    num: "05",
    title: "Comparte",
    desc: "Envía invitaciones digitales de diseño impecable que actúan como el primer capítulo de tu gran historia. Realiza un seguimiento de confirmaciones en tiempo real con una interfaz intuitiva y sofisticada.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCj8jR5cETEISUPPkoqbUXWyQBE7KH446RfCXyFEGtjtNpBSxN4ERjJVcbKLG05ZpknN7clVb13gDcWpBpsPCOoeuf48gfcBOUI5xQ0iOYrEAW26RZC_MPYeDOA4vc5muYwTD2ERwyfHD6H1pZC1gU_fVFRab6SbaLO9pP-GBTliTOPwdQ57nK084-OiV91keH-DkII-KRflbxaikY08WzrQJGyW1TWH-kN5ZnEgCfFUufSxP_T5gHH8pyq-Q1JytoPP83TYVI6NFw",
  },
  {
    shortNum: "6",
    num: "06",
    title: "Disfruta tu evento",
    desc: "Nuestra curaduría se encarga de que cada segundo sea una memoria inolvidable. Vive tu evento con la tranquilidad de que cada detalle ha sido planificado para alcanzar la perfección estética y emocional.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAjZtWHcJNT1hCoELyEBjuGWrE7rO-X0kw21jG1Czb7lbrBNnJtGmwkqhGslZ3B881hV9suIOT9NaWrwiFVQ2mYeEwJIa9JOThvkdf-f1q6urVkSHl-oT_7IpeuV0NKkGKwAyvIc7pSr1UG6AiF6QHy0Qz9m6k9gkuUd5fdnlmOnejf9SDG0BbWvkPZDFzJfiv6GlPsNGFSBw02O2IPeFrz49HATMq-bvP28JIilPn-MIckyfWg4nPTV_w0e4SC6_wzzAvBcLRTW9M",
  },
];

const FINAL_CTA_BG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuA5b8ffsHvIWVpOZ-cLHVS1C6y5Q1egc4Dc1UlQcagzA6KKu_0uXx7DzEjuFPZsL4J4MmVT_O8BXOv9alqE1-mIiQtzT4NtPOplNNe5NN-PMtceuE-j8_w-HaFwFa-3mzh0lJceQIm6qkTMlMttAINUJhb4PS1aMUJWHfL4zokAlHGEoCCjuVRIo3YUNoi_9LORDTBh0GtCPBX-L1qrWToz4gTaf0G3XOuLd5tY7A4hSxedtzIUufZwr5BRqTZBi9OnKF4c9bMCyv4";

export default function ComoCrearEventoPage() {
  const [hoveredHeroCard, setHoveredHeroCard] = useState<number | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface overflow-x-hidden selection:bg-primary selection:text-white">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-row items-center gap-4 sm:gap-8 min-[1064px]:gap-0 px-4 sm:px-8 md:px-14 lg:px-20 py-28 min-[1064px]:py-32 relative overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              alt="Hero Background"
              className="w-full h-full object-cover object-center"
              src={HERO_BG}
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>

          <div className="relative z-10 shrink-0 min-[1064px]:shrink min-[1064px]:w-3/5 hidden md:flex flex-col min-[1064px]:flex-row gap-4 min-[1064px]:gap-8 h-auto min-[1064px]:h-[600px]">
            {HERO_CARDS.map((card, idx) => {
              const mobileStaggerClass =
                idx === 0
                  ? ""
                  : idx === 1
                    ? "min-[768px]:max-[1063px]:ml-10"
                    : "min-[768px]:max-[1063px]:ml-20";

              return (
                <div
                  key={card.label}
                  onMouseEnter={() => setHoveredHeroCard(idx)}
                  onMouseLeave={() => setHoveredHeroCard(null)}
                  className={`w-[15rem] h-[15rem] min-[1064px]:w-auto min-[1064px]:flex-1 min-[1064px]:h-full ${mobileStaggerClass} relative overflow-hidden group bg-white p-1.5 sm:p-2 rounded-xl shadow-2xl transition-all duration-700 ${
                    card.offset ? "min-[1064px]:translate-y-8" : ""
                  } ${
                    hoveredHeroCard !== null && hoveredHeroCard !== idx
                      ? "opacity-70"
                      : "opacity-100"
                  }`}
                >
                  <div className="w-full h-full relative overflow-hidden rounded-xl">
                    <img
                      alt={card.alt}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      src={card.src}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 font-sans font-semibold text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 uppercase tracking-widest text-[10px]">
                      {card.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex-1 min-w-0 min-[1064px]:flex-none min-[1064px]:w-2/5 flex flex-col justify-center items-start min-[1064px]:-ml-24 relative z-30">
            <h1 className="font-serif font-bold text-white text-3xl sm:text-5xl md:text-6xl min-[1064px]:text-7xl lg:text-8xl leading-[0.95] mb-4 sm:mb-6 drop-shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
              Cómo crear un evento
            </h1>
            <div className="backdrop-blur-md bg-white/10 rounded-2xl px-5 py-4 sm:px-6 sm:py-5 max-w-md mb-6 sm:mb-10">
              <p className="font-body text-xs sm:text-base md:text-lg min-[1064px]:text-xl text-white leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]">
                Es un placer tenerte de vuelta. Tu visión artística y nuestra
                plataforma son la pareja perfecta para crear legados
                inolvidables.
              </p>
            </div>
            <Link
              href="/crear-evento"
              className="bg-primary text-white font-sans text-[10px] sm:text-xs font-semibold px-6 py-3.5 sm:px-10 sm:py-5 rounded-full hover:bg-accent-gold hover:text-primary transition-all duration-500 uppercase tracking-widest flex items-center gap-2 sm:gap-3 group shadow-2xl"
            >
              <span>Crear Evento</span>
              <span className="material-symbols-outlined text-sm sm:text-base group-hover:translate-x-2 transition-transform">
                arrow_forward
              </span>
            </Link>
          </div>
        </section>

        {/* Step-by-Step Zig-Zag Section */}
        <section className="px-5 sm:px-8 md:px-16 lg:px-20 py-20 md:py-32 bg-background overflow-hidden">
          <div className="max-w-[1280px] mx-auto">
            <div className="mb-16 md:mb-24 text-center">
              <span className="font-sans font-semibold text-primary mb-4 block uppercase tracking-[0.4em] text-xs">
                Guía de Inicio
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-[64px] md:leading-[1.05] font-semibold text-primary">
                Cómo crear tu evento
              </h2>
            </div>

            <div className="space-y-10 md:space-y-40">
              {STEPS.map((step, idx) => {
                const isReversed = idx % 2 === 1;
                return (
                  <div
                    key={step.num}
                    className={`flex flex-col ${
                      isReversed ? "md:flex-row-reverse" : "md:flex-row"
                    } items-center gap-12 md:gap-24 lg:gap-32`}
                  >
                    <div className="w-full md:w-1/2 border-2 border-accent-gold rounded-xl overflow-hidden shadow-2xl relative group">
                      <img
                        alt={step.title}
                        className="w-full aspect-[4/5] object-cover group-hover:scale-105 transition-transform duration-1000"
                        src={step.image}
                      />
                      <div className="absolute inset-4 border-2 border-accent-gold rounded-xl pointer-events-none z-30" />
                      <div className="absolute top-6 left-6 sm:top-8 sm:left-8 font-serif font-bold text-7xl sm:text-8xl leading-none text-accent-gold opacity-60 z-20 select-none">
                        {step.shortNum}
                      </div>

                      {/* Mobile (< 768px): Texto dentro de la tarjeta en la parte baja */}
                      <div className="md:hidden absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/90 via-black/70 to-transparent backdrop-blur-[2px] px-7 pb-7 pt-20">
                        <span className="font-serif font-semibold text-accent-gold/80 block mb-1 text-2xl leading-none">
                          {step.num}
                        </span>
                        <h3 className="font-serif font-semibold text-2xl text-white mb-2 leading-tight drop-shadow">
                          {step.title}
                        </h3>
                        <p className="font-body text-xs sm:text-sm text-white/90 leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                    </div>

                    {/* Desktop (>= 768px): Texto lateral zig-zag */}
                    <div
                      className={`hidden md:block w-full md:w-1/2 max-w-lg ${
                        isReversed ? "md:text-right" : ""
                      }`}
                    >
                      <span className="font-serif font-semibold text-primary/20 block mb-4 text-5xl sm:text-6xl leading-none">
                        {step.num}
                      </span>
                      <h3 className="font-serif font-semibold text-3xl sm:text-4xl text-primary mb-6 leading-tight">
                        {step.title}
                      </h3>
                      <p className="font-body text-base text-on-surface-variant leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Final High-Impact CTA */}
        <section className="relative min-h-[520px] md:h-[600px] w-full flex items-center justify-center overflow-hidden py-20">
          <div className="absolute inset-0 z-0">
            <img
              alt="Luxury Event Background"
              className="w-full h-full object-cover object-center"
              src={FINAL_CTA_BG}
            />
            <div className="absolute inset-0 bg-black/45" />
          </div>

          <div className="relative z-10 text-center px-5 sm:px-8 md:px-16 max-w-4xl">
            <h2 className="font-serif font-bold text-white text-4xl sm:text-5xl md:text-7xl mb-8 tracking-tight leading-tight drop-shadow-lg">
              Diseñando el futuro de los momentos que importan
            </h2>
            <p className="font-body text-base sm:text-lg md:text-xl text-white/85 mb-12 max-w-2xl mx-auto leading-relaxed">
              Diseña una experiencia única y memorable con nuestra curaduría
              editorial.
            </p>
            <div className="flex justify-center">
              <Link
                href="/crear-evento"
                className="inline-flex items-center gap-4 bg-primary hover:bg-white text-white hover:text-primary px-10 sm:px-12 py-5 rounded-full transition-all duration-500 group shadow-2xl"
              >
                <span className="font-sans font-semibold text-xs sm:text-sm uppercase tracking-[0.3em]">
                  Empezar un proyecto
                </span>
                <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
