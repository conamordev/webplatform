"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const HERO_IMAGE =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBuo02eg_BMjbz3BmZ50nw_F4nhkD1DY-7jFojhETIQZI6zOJFOs2CIVA3vtZcKulFQaOmAHE1O5Fy1lRRpun9hmSHoEkmsbnQ-MfW9-Yp8vwKpUoevo9Y6pgre74d7w3s5GvNfkL3Ww07w6_2YbtY9BEHSkIWHJFiH-8WpZfQOueXo_YN6yVOCAqJrSl89Y_laXIEVMbwrD2Zy8mCg5WFxh60XFTxTyaGi_RPvIYjYXa-q22STPGTyFzj2w-kpeR_4Huel4IOA6F0";

const HERO_FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=2000&q=85";

const FAQ_CATEGORIES = [
  {
    id: "eventos",
    label: "Creación de Eventos",
    heading: "01. Creación de Eventos",
    items: [
      {
        question: "¿Cómo empiezo a organizar mi primer evento?",
        answer:
          'Para iniciar, simplemente acceda a su panel de control y seleccione "Crear Evento". Nuestro asistente le guiará a través de la elección de fechas, locaciones preferidas y el estilo visual que desea para su celebración.',
      },
      {
        question: "¿Puedo invitar a colaboradores a mi planeación?",
        answer:
          'Absolutamente. En la sección "Equipo", puede añadir correos electrónicos de familiares o planeadores profesionales para que tengan acceso compartido a las listas de tareas y confirmaciones.',
      },
    ],
  },
  {
    id: "regalos",
    label: "Mesa de Regalos",
    heading: "02. Mesa de Regalos",
    items: [
      {
        question: "¿Cómo personalizo mi mesa de regalos?",
        answer:
          'Dentro de su evento, seleccione la pestaña "Regalos". Podrá añadir artículos de nuestro catálogo curado, fondos para viajes o causas de caridad.',
      },
    ],
  },
  {
    id: "pagos",
    label: "Pagos y Seguridad",
    heading: "03. Pagos y Seguridad",
    items: [
      {
        question: "¿Es seguro el proceso de pago?",
        answer:
          "Contamos con certificación SSL de 256 bits y alianzas con procesadores de pago líderes. No almacenamos datos sensibles de tarjetas.",
      },
    ],
  },
];

export default function AyudaPage() {
  const [heroSrc, setHeroSrc] = useState(HERO_IMAGE);

  const handleScrollToCategory = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface selection:bg-primary selection:text-white overflow-x-hidden relative">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-start overflow-hidden w-full transition-all duration-1000 ease-out">
          <div className="absolute inset-0 z-0">
            <img
              alt="Concierge de lujo en un entorno minimalista"
              className="w-full h-full object-cover object-center"
              src={heroSrc}
              onError={() => {
                if (heroSrc !== HERO_FALLBACK_IMAGE) {
                  setHeroSrc(HERO_FALLBACK_IMAGE);
                }
              }}
            />
            <div className="absolute inset-0 bg-ink-black/40" />
          </div>

          <div className="relative z-10 w-full pt-32 pb-12 pr-5 sm:pr-8 md:pr-12">
            <div className="flex flex-col gap-8 items-start">
              {/* Information Box 1: Title */}
              <div className="bg-white px-10 md:px-16 py-7 md:py-8 rounded-xl rounded-l-none shadow-2xl w-fit text-ink-black relative">
                <div className="absolute inset-1.5 border-2 border-accent-gold rounded-lg rounded-l-none pointer-events-none" />
                <span className="font-sans text-xs sm:text-sm font-semibold text-primary uppercase tracking-[0.2em] mb-1 opacity-70 block">
                  Centro de Ayuda
                </span>
                <h1 className="font-serif font-bold text-4xl md:text-5xl text-primary uppercase tracking-tighter">
                  Ayuda
                </h1>
              </div>

              {/* Information Box 2: Description */}
              <div className="bg-white p-8 sm:p-10 md:p-16 rounded-xl rounded-l-none shadow-2xl w-full max-w-2xl flex flex-col gap-6 text-ink-black relative">
                <div className="absolute inset-1.5 border-2 border-accent-gold rounded-lg rounded-l-none pointer-events-none" />
                <p className="font-body text-base sm:text-lg md:text-xl text-on-surface leading-relaxed italic">
                  Nuestro servicio de concierge personalizado está diseñado para
                  elevar cada detalle de su celebración. Encuentre respuestas
                  aquí o permítanos asistirle directamente.
                </p>
                <div className="pt-6 border-t border-muted-border">
                  <p className="font-sans text-xs font-medium uppercase tracking-widest text-primary">
                    Hecho con Intencionalidad
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 md:py-24 px-5 sm:px-8 md:px-16 lg:px-20 bg-surface-container-low">
          <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Column: Oversized Navigation */}
            <div className="md:col-span-5">
              <div className="md:sticky md:top-32">
                <h2 className="font-serif text-4xl sm:text-5xl md:text-[34px] md:leading-[1.1] lg:text-[48px] lg:leading-[1.08] xl:text-[64px] xl:leading-[72px] font-bold text-primary uppercase tracking-tighter mb-8">
                  Preguntas
                  <br />
                  Frecuentes
                </h2>
                <div className="w-24 h-1 bg-accent-gold mb-10 md:mb-12" />
                <ul className="space-y-4">
                  {FAQ_CATEGORIES.map((category) => (
                    <li key={category.id}>
                      <a
                        href={`#${category.id}`}
                        onClick={(e) => handleScrollToCategory(e, category.id)}
                        className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-widest text-primary hover:text-accent-gold transition-colors block"
                      >
                        {category.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Minimalist Accordions */}
            <div className="md:col-span-7 space-y-20 md:space-y-24">
              {FAQ_CATEGORIES.map((category) => (
                <div
                  key={category.id}
                  id={category.id}
                  className="scroll-mt-32"
                >
                  <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-primary uppercase tracking-tight mb-8">
                    {category.heading}
                  </h3>
                  <div className="border-t border-accent-gold">
                    {category.items.map((item) => (
                      <details
                        key={item.question}
                        className="group py-6 border-b border-accent-gold"
                      >
                        <summary className="flex justify-between items-center gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                          <span className="font-body text-base sm:text-lg md:text-xl text-on-surface group-hover:text-primary transition-colors">
                            {item.question}
                          </span>
                          <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-180 text-primary shrink-0">
                            expand_more
                          </span>
                        </summary>
                        <div className="mt-4 font-body text-sm sm:text-base text-on-surface-variant max-w-2xl leading-relaxed">
                          {item.answer}
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-20 md:py-24 bg-background">
          <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
            <div className="h-[1px] bg-gradient-to-r from-transparent via-muted-border to-transparent mb-12" />
            <h2 className="font-serif text-3xl sm:text-[32px] sm:leading-[40px] font-semibold text-primary mb-6">
              ¿Aún tienes dudas?
            </h2>
            <p className="font-body text-base sm:text-lg md:text-xl text-on-surface-variant mb-10 max-w-2xl mx-auto leading-relaxed">
              Nuestro equipo de expertos está disponible para brindarle atención
              personalizada y asegurar que su evento sea impecable.
            </p>
            <Link
              href="/contacto"
              className="inline-block px-12 py-4 bg-primary text-white font-sans text-xs sm:text-sm font-semibold uppercase tracking-widest rounded-xl hover:bg-ink-black transition-colors duration-300 shadow-2xl"
            >
              Ir a Contacto
            </Link>
            <div className="h-[1px] bg-gradient-to-r from-transparent via-muted-border to-transparent mt-12" />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

