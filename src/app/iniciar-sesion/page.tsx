"use client";

import React, { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import AuthEditorialShell, {
  AUTH_INPUT_CLASS,
  AUTH_LABEL_CLASS,
} from "@/components/auth/AuthEditorialShell";

function IniciarSesionContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, loginSocial } = useAuth();

  const rawNext = searchParams.get("next");
  const redirectTo =
    rawNext && rawNext.startsWith("/") && !rawNext.startsWith("//")
      ? rawNext
      : "/perfil";

  const registerHref = rawNext
    ? `/registro?next=${encodeURIComponent(redirectTo)}`
    : "/registro";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [resetModal, setResetModal] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetSent, setResetSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await login(email || "usuario@conamor.mx", password);
      if (res && !res.success) {
        setError(res.error || "Credenciales incorrectas");
        setLoading(false);
        return;
      }
      router.push(redirectTo);
    } catch (err: any) {
      setError(err?.message || "Error al iniciar sesión");
    } finally {
      setLoading(false);
    }
  };

  const handleSocial = async (provider: "google" | "facebook") => {
    setError("");
    const res = await loginSocial(provider, redirectTo);
    if (!res.success) {
      setError(
        res.error?.includes("provider is not enabled")
          ? `El proveedor ${provider === "google" ? "Google" : "Facebook"} aún no está habilitado en Supabase Auth.`
          : res.error || "Error al conectar con el proveedor social."
      );
      return;
    }
    if (!res.redirecting) {
      router.push(redirectTo);
    }
  };

  const handlePasswordReset = (e: React.FormEvent) => {
    e.preventDefault();
    setResetSent(true);
    setTimeout(() => {
      setResetModal(false);
      setResetSent(false);
    }, 2000);
  };

  return (
    <AuthEditorialShell
      title="Inicia sesión para ver tus eventos"
      googleLabel="Iniciar sesión con Google"
      facebookLabel="Iniciar sesión con Facebook"
      emailButtonLabel="Iniciar sesión con correo electrónico"
      onSocialAuth={handleSocial}
      showEmailForm={showEmailForm}
      onToggleEmailForm={setShowEmailForm}
      error={error}
      footerPrompt="¿No tienes una cuenta?"
      footerLinkLabel="Regístrate aquí"
      footerLinkHref={registerHref}
      modal={
        resetModal ? (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl p-8 max-w-md w-full space-y-6 shadow-2xl border border-accent-gold/50">
              <div className="flex justify-between items-center">
                <h3 className="font-serif text-2xl font-bold text-primary">
                  Recuperar Contraseña
                </h3>
                <button
                  type="button"
                  onClick={() => setResetModal(false)}
                  className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              {resetSent ? (
                <div className="p-4 bg-emerald-50 rounded-2xl text-emerald-800 text-xs font-sans text-center">
                  Te hemos enviado un enlace de recuperación a{" "}
                  {resetEmail || "tu correo"}. Revisa tu bandeja de entrada.
                </div>
              ) : (
                <form onSubmit={handlePasswordReset} className="space-y-4">
                  <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                    Ingresa el correo con el que te registraste y te enviaremos
                    las instrucciones para restablecer tu contraseña.
                  </p>
                  <input
                    type="email"
                    required
                    value={resetEmail}
                    onChange={(e) => setResetEmail(e.target.value)}
                    placeholder="tu@correo.com"
                    className={AUTH_INPUT_CLASS}
                  />
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-primary text-white font-sans text-xs uppercase tracking-widest font-bold hover:bg-primary-container transition-all shadow-lg cursor-pointer"
                  >
                    Enviar Enlace
                  </button>
                </form>
              )}
            </div>
          </div>
        ) : null
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label className={AUTH_LABEL_CLASS}>Correo Electrónico</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="camila@conamor.mx"
            className={AUTH_INPUT_CLASS}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between items-center">
            <label className={AUTH_LABEL_CLASS}>Contraseña</label>
            <button
              type="button"
              onClick={() => setResetModal(true)}
              className="font-sans text-[11px] text-primary hover:underline font-semibold cursor-pointer"
            >
              ¿La olvidaste?
            </button>
          </div>
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••••••"
            className={AUTH_INPUT_CLASS}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 rounded-xl bg-primary text-white font-sans text-xs uppercase tracking-[0.2em] font-bold hover:bg-accent-gold hover:text-on-surface transition-all duration-500 shadow-2xl active:scale-[0.98] disabled:opacity-60 mt-2 cursor-pointer"
        >
          {loading ? "Ingresando..." : "Ingresar a mi Cuenta"}
        </button>
      </form>
    </AuthEditorialShell>
  );
}

export default function IniciarSesionPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <IniciarSesionContent />
    </Suspense>
  );
}
