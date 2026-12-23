"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const ERROR_BG_IMAGE =
  "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=2000&q=85";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    console.error("App Error:", error);
  }, [error]);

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
          src={ERROR_BG_IMAGE}
          style={{
            transform: `scale(1.05) translate(${parallax.x}px, ${parallax.y}px)`,
          }}
        />
        <div className="absolute inset-0 bg-ink-black/25 backdrop-blur-[2px]" />
      </div>

      {/* Floating Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="relative z-10 flex-1 min-h-screen flex items-center justify-center px-5 sm:px-8 md:px-20 pt-28 pb-16">
        <div className="max-w-3xl w-full">
          {/* Content Container with Offset Crimson Floating Frame & Gold Internal Border */}
          <div
            className="relative z-10 bg-surface-container-low/95 backdrop-blur-md p-10 sm:p-12 md:p-20 shadow-2xl text-center rounded-xl transition-transform duration-150 ease-out"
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

              <h1 className="font-serif font-bold text-4xl sm:text-5xl md:text-[64px] md:leading-[72px] text-primary uppercase tracking-tight">
                ERROR 500
              </h1>

              <h2 className="font-body text-lg sm:text-xl md:text-2xl text-on-surface-variant max-w-md mx-auto italic leading-relaxed">
                Estamos puliendo los detalles, por favor regresa pronto.
              </h2>

              <div className="w-12 border-t border-primary/30 my-2" />

              <p className="font-body text-sm sm:text-base text-on-surface/80 mb-6 max-w-md leading-relaxed">
                Nuestros coordinadores están trabajando incansablemente para
                restaurar la armonía en nuestra plataforma. Su paciencia es
                apreciada.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full">
                <Link
                  href="/"
                  className="w-full sm:w-auto bg-primary text-white px-10 py-4 font-sans text-xs sm:text-sm font-semibold uppercase tracking-widest transition-all hover:bg-primary-container active:scale-95 shadow-2xl rounded-xl"
                >
                  VOLVER AL INICIO
                </Link>
                <button
                  type="button"
                  onClick={() => reset()}
                  className="font-sans text-xs font-semibold uppercase tracking-widest text-primary/75 hover:text-primary border-b border-transparent hover:border-primary transition-colors py-2 cursor-pointer"
                >
                  Reintentar
                </button>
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
