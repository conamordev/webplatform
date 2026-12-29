"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const AUTH_LABEL_CLASS =
  "font-sans text-[11px] font-semibold text-primary uppercase tracking-[0.15em] block text-left";

export const AUTH_INPUT_CLASS =
  "w-full px-4 py-3.5 rounded-xl border border-primary/20 bg-white/75 backdrop-blur-sm text-sm font-body text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all";

interface AuthEditorialShellProps {
  title: string;
  googleLabel: string;
  facebookLabel: string;
  emailButtonLabel: string;
  showEmailArrow?: boolean;
  onSocialAuth: (provider: "google" | "facebook") => void;
  showEmailForm: boolean;
  onToggleEmailForm: (show: boolean) => void;
  error?: string;
  footerPrompt: string;
  footerLinkLabel: string;
  footerLinkHref: string;
  children: React.ReactNode;
  modal?: React.ReactNode;
}

export default function AuthEditorialShell({
  title,
  googleLabel,
  facebookLabel,
  emailButtonLabel,
  showEmailArrow = false,
  onSocialAuth,
  showEmailForm,
  onToggleEmailForm,
  error,
  footerPrompt,
  footerLinkLabel,
  footerLinkHref,
  children,
  modal,
}: AuthEditorialShellProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface antialiased selection:bg-primary selection:text-white overflow-x-hidden">
      <Navbar />

      <main className="flex-1 min-h-screen flex flex-col items-center justify-center relative pt-36 sm:pt-44 pb-24 px-4">
        <div className="max-w-[1280px] w-full flex flex-col items-center">
          <div className="flex flex-col items-center space-y-10 sm:space-y-12 w-full max-w-lg text-center">
            {/* Editorial Title + Gold Divider */}
            <div className="space-y-6">
              <h1 className="font-serif text-[30px] sm:text-[32px] leading-[40px] font-semibold text-primary tracking-tight px-4">
                {title}
              </h1>
              <div className="flex justify-center">
                <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-accent-gold to-transparent" />
              </div>
            </div>

            <div className="w-full space-y-8 px-4 sm:px-6 md:px-0">
              {error && (
                <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs font-sans text-left">
                  {error}
                </div>
              )}

              {/* Social Auth Section */}
              <div className="flex flex-col space-y-4 w-full">
                <button
                  type="button"
                  onClick={() => onSocialAuth("google")}
                  className="flex items-center justify-center gap-4 py-4 px-5 border border-primary/20 rounded-xl hover:border-primary transition-all duration-300 bg-white/55 backdrop-blur-sm shadow-sm active:scale-[0.98] w-full cursor-pointer"
                >
                  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                  <span className="font-sans text-[11px] font-semibold uppercase tracking-widest text-on-surface">
                    {googleLabel}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onSocialAuth("facebook")}
                  className="flex items-center justify-center gap-4 py-4 px-5 border border-primary/20 rounded-xl hover:border-primary transition-all duration-300 bg-white/55 backdrop-blur-sm shadow-sm active:scale-[0.98] w-full cursor-pointer"
                >
                  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                    <path
                      d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
                      fill="#1877F2"
                    />
                  </svg>
                  <span className="font-sans text-[11px] font-semibold uppercase tracking-widest text-on-surface">
                    {facebookLabel}
                  </span>
                </button>
              </div>

              {/* Editorial Divider */}
              <div className="relative py-3">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-primary/15" />
                </div>
                <div className="relative flex justify-center text-xs">
                  <span className="px-6 bg-background font-sans text-xs font-medium text-primary/70 uppercase tracking-[0.35em] italic">
                    O
                  </span>
                </div>
              </div>

              {/* Email CTA or Expanded Email Form */}
              <div className="flex flex-col space-y-8">
                {!showEmailForm ? (
                  <button
                    type="button"
                    onClick={() => onToggleEmailForm(true)}
                    className="w-full font-sans text-xs sm:text-sm font-bold py-5 px-5 tracking-[0.22em] transition-all duration-500 uppercase rounded-xl shadow-2xl flex items-center justify-center bg-accent-gold text-on-surface hover:bg-primary hover:text-white active:scale-[0.98] cursor-pointer"
                  >
                    <span>{emailButtonLabel}</span>
                    {showEmailArrow && (
                      <span className="material-symbols-outlined ml-3 text-sm">
                        arrow_forward
                      </span>
                    )}
                  </button>
                ) : (
                  <div className="bg-white/75 backdrop-blur-md border border-primary/15 rounded-2xl p-6 sm:p-8 shadow-xl space-y-5 text-left">
                    <div className="flex items-center justify-between pb-3 border-b border-primary/10">
                      <span className="font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-primary">
                        {emailButtonLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleEmailForm(false)}
                        className="inline-flex items-center gap-1 font-sans text-[10px] uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-sm">
                          close
                        </span>
                        <span>Ocultar</span>
                      </button>
                    </div>
                    {children}
                  </div>
                )}

                {/* Switch Auth Mode Footer */}
                <div className="flex flex-col items-center space-y-4 pt-4">
                  <div className="h-[1px] w-20 bg-gradient-to-r from-transparent via-accent-gold to-transparent" />
                  <p className="font-body text-sm text-on-surface-variant">
                    {footerPrompt}
                  </p>
                  <Link
                    href={footerLinkHref}
                    className="font-sans text-xs font-bold text-primary hover:opacity-75 transition-opacity underline decoration-accent-gold underline-offset-8 uppercase tracking-widest"
                  >
                    {footerLinkLabel}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {modal}

      <Footer />
    </div>
  );
}

