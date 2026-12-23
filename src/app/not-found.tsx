"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const ERROR_400_BG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuA0NFiUlD0BT83k7oOon5TLlTBKLPzm6zwgMXBTco8QXHYFmZm07pbDAKwtcjfLALSgYYs_T519AlaPySKD2X2KzIZ6k3edTxojmAFwvUwUoOJaZkgTECtSI3-5JcTO9EHgUm-y9kCuQBk5uL5SmLjUltRmLMpwyP_H8VXQpexM5wOMNVTt684qxhdbd275SBXF4ANpqBMaEV4HQo5b2yfEd0wETvgMdKKpAH5KPXEmc3Xz5hrj_a7jNytV5ZU3wN-b7jbFTvpjiTU";

const ERROR_400_FALLBACK =
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=85";

export default function NotFound() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [bgSrc, setBgSrc] = useState(ERROR_400_BG);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const frame = frameRef.current;
      if (!frame) return;

      const rect = frame.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const intensity = 0.01;
      setOffset({ x: x * intensity, y: y * intensity });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative bg-surface-container-low selection:bg-primary selection:text-white overflow-x-hidden">
      {/* Hero Background with full viewport coverage */}
      <div className="fixed inset-0 z-0">
        <img
          alt="Vista interior de un espacio minimalista y elegante con iluminación cálida"
          className="w-full h-full object-cover opacity-90"
          src={bgSrc}
          onError={() => {
            if (bgSrc !== ERROR_400_FALLBACK) {
              setBgSrc(ERROR_400_FALLBACK);
            }
          }}
        />
        <div className="absolute inset-0 bg-surface/30 backdrop-blur-[2px]" />
      </div>

      {/* Floating Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="relative z-10 flex-1 min-h-screen flex items-center justify-center px-5 sm:px-8 md:px-20 pt-28 pb-12">
        <div className="max-w-3xl w-full">
          {/* Content Container with Floating Frame & Gold Internal Border */}
          <div
            ref={frameRef}
            className="relative z-10 bg-surface-container-low p-10 sm:p-12 md:p-20 shadow-2xl text-center rounded-xl transition-transform duration-150 ease-out"
            style={{
              transform: `translate(${offset.x}px, ${offset.y}px)`,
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

              <h1 className="font-serif font-bold text-4xl sm:text-5xl md:text-[64px] md:leading-[72px] text-primary uppercase tracking-tight">
                Error 400
              </h1>

              <h2 className="font-body text-lg sm:text-xl text-on-surface-variant max-w-md mx-auto italic leading-relaxed">
                Parece que esta invitación se ha extraviado
              </h2>

              <div className="w-full border-t border-muted-border my-4 sm:my-6" />

              <p className="font-body text-sm sm:text-base text-on-surface mb-4 sm:mb-6 max-w-xl leading-relaxed">
                Lo sentimos, la página que estás buscando no pudo ser procesada.
                Es posible que el enlace sea incorrecto o haya caducado.
                Permítenos guiarte de vuelta a la celebración.
              </p>

              <div className="flex flex-col md:flex-row items-center justify-center gap-6 w-full">
                <Link
                  href="/"
                  className="w-full md:w-auto bg-primary text-white px-10 py-4 font-sans text-xs sm:text-sm font-semibold uppercase tracking-widest transition-all hover:bg-primary-container active:scale-95 shadow-2xl rounded-xl"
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
