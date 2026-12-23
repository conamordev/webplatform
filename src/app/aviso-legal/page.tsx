"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const LEGAL_BG_IMAGE =
  "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=2000&q=85";

export default function AvisoLegalPage() {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
      const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
      setParallax({ x: moveX, y: moveY });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative bg-surface-container-low selection:bg-primary selection:text-white overflow-x-hidden">
      {/* Hero Background Layer */}
      <div className="fixed inset-0 z-0 overflow-hidden">
        <img
          alt="Fondo editorial atmosférico"
          className="w-full h-full object-cover opacity-90 transition-transform duration-150 ease-out"
          src={LEGAL_BG_IMAGE}
          style={{
            transform: `scale(1.05) translate(${parallax.x}px, ${parallax.y}px)`,
          }}
        />
        <div className="absolute inset-0 bg-ink-black/20 backdrop-blur-[2px]" />
      </div>

      {/* Official Floating Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="relative z-10 flex-1 min-h-screen pt-36 md:pt-40 pb-24 flex items-center justify-center px-5 sm:px-8 md:px-20">
        <div className="max-w-4xl w-full">
          {/* Content Container with Floating Frame (Parchment Card) */}
          <div
            className="relative z-10 bg-surface-container-low/95 backdrop-blur-md p-8 sm:p-12 md:p-20 shadow-2xl rounded-xl transition-transform duration-150 ease-out"
            style={{
              transform: `translate(${parallax.x * 0.5}px, ${parallax.y * 0.5}px)`,
            }}
          >
            {/* Offset crimson outer frame */}
            <div
              aria-hidden="true"
              className="absolute top-3 left-3 -right-3 -bottom-3 sm:top-4 sm:left-4 sm:-right-4 sm:-bottom-4 border border-primary rounded-xl -z-10 pointer-events-none"
            />
            {/* Gold internal border */}
            <div
              aria-hidden="true"
              className="absolute inset-1.5 border-2 border-accent-gold rounded-lg pointer-events-none"
            />

            <div className="flex flex-col items-center gap-6 relative z-10">
              <span className="h-[1px] w-10 bg-primary block" />

              <h1 className="font-serif font-bold text-3xl sm:text-4xl md:text-[48px] md:leading-[56px] text-primary uppercase tracking-tight text-center">
                Aviso Legal
              </h1>

              <div className="w-full text-left space-y-10 sm:space-y-12 mt-6 sm:mt-8 max-h-[60vh] overflow-y-auto pr-3 sm:pr-4">
                <section id="identidad" className="scroll-mt-6">
                  <h2 className="font-serif text-2xl sm:text-[32px] sm:leading-[40px] font-semibold text-primary mb-4 italic">
                    Identidad y Titularidad
                  </h2>
                  <p className="font-body text-base sm:text-lg md:text-[20px] md:leading-[32px] text-on-surface-variant leading-relaxed">
                    En cumplimiento con la ley, informamos que el titular de
                    esta plataforma es{" "}
                    <span className="font-semibold text-primary">
                      Con Amor Eventos S.A. de C.V.
                    </span>
                    , entidad dedicada a la curaduría de momentos irrepetibles.
                  </p>
                </section>

                <div className="w-full border-t border-primary/10" />

                <section id="terminos" className="scroll-mt-6">
                  <h2 className="font-serif text-2xl sm:text-[32px] sm:leading-[40px] font-semibold text-primary mb-4 italic">
                    Términos de Uso
                  </h2>
                  <p className="font-body text-base sm:text-lg md:text-[20px] md:leading-[32px] text-on-surface-variant leading-relaxed">
                    El acceso a nuestra boutique digital implica la aceptación
                    de nuestras condiciones de uso diseñadas para preservar la
                    exclusividad y respeto en cada celebración. Nos reservamos
                    el derecho de admisión digital para garantizar la integridad
                    de nuestra comunidad.
                  </p>
                </section>

                <div className="w-full border-t border-primary/10" />

                <section id="tarifas" className="scroll-mt-6">
                  <h2 className="font-serif text-2xl sm:text-[32px] sm:leading-[40px] font-semibold text-primary mb-4 italic">
                    Propiedad Intelectual
                  </h2>
                  <p className="font-body text-base sm:text-lg md:text-[20px] md:leading-[32px] text-on-surface-variant leading-relaxed">
                    Todo el contenido editorial, visual y estructural es
                    propiedad protegida de Con Amor Eventos. Queda estrictamente{" "}
                    <span className="text-primary italic">
                      prohibida su reproducción
                    </span>
                    , distribución o comunicación pública sin consentimiento
                    expreso por escrito de los titulares.
                  </p>
                </section>

                <div className="w-full border-t border-primary/10" />

                <section id="privacidad" className="scroll-mt-6">
                  <h2 className="font-serif text-2xl sm:text-[32px] sm:leading-[40px] font-semibold text-primary mb-4 italic">
                    Privacidad y Cookies
                  </h2>
                  <p className="font-body text-base sm:text-lg md:text-[20px] md:leading-[32px] text-on-surface-variant leading-relaxed">
                    Tratamos sus datos con la máxima elegancia y
                    confidencialidad, cumpliendo estrictamente con la normativa
                    vigente de protección de datos personales. Su privacidad es
                    el pilar de nuestra confianza mutua.
                  </p>
                </section>
              </div>

              <div className="flex flex-col md:flex-row items-center justify-center gap-8 w-full mt-8 sm:mt-12">
                <Link
                  href="/"
                  className="bg-primary text-white px-12 py-4 font-sans text-xs sm:text-sm font-semibold uppercase tracking-widest transition-all hover:bg-primary-container active:scale-95 shadow-2xl rounded-xl"
                >
                  VOLVER AL INICIO
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Official Footer */}
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
