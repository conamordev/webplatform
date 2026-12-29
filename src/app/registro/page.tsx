"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import AuthEditorialShell, {
  AUTH_INPUT_CLASS,
  AUTH_LABEL_CLASS,
} from "@/components/auth/AuthEditorialShell";

function RegistroContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { signUp, loginSocial } = useAuth();

  const rawNext = searchParams.get("next");
  const redirectTo =
    rawNext && rawNext.startsWith("/") && !rawNext.startsWith("//")
      ? rawNext
      : "/crear-evento";

  const loginHref = rawNext
    ? `/iniciar-sesion?next=${encodeURIComponent(redirectTo)}`
    : "/iniciar-sesion";

  const [form, setForm] = useState({
    name: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    acceptedTerms: true,
    consentDataProcessing: true,
  });
  const [error, setError] = useState("");
  const [showEmailForm, setShowEmailForm] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    if (!form.acceptedTerms) {
      setError(
        "Debes aceptar los Términos y Condiciones y la Política de Privacidad."
      );
      return;
    }

    const res = await signUp(form.email, form.password, {
      name: form.name,
      lastName: form.lastName,
      phone: form.phone,
    });

    if (res && !res.success) {
      setError(res.error || "Ocurrió un error al registrar la cuenta");
      return;
    }

    router.push(redirectTo);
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

  return (
    <AuthEditorialShell
      title="Regístrate para crear un evento"
      googleLabel="Registrarme con Google"
      facebookLabel="Registrarme con Facebook"
      emailButtonLabel="Registrarme con correo"
      showEmailArrow
      onSocialAuth={handleSocial}
      showEmailForm={showEmailForm}
      onToggleEmailForm={setShowEmailForm}
      error={error}
      footerPrompt="¿Ya creaste una cuenta?"
      footerLinkLabel="Inicia sesión"
      footerLinkHref={loginHref}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className={AUTH_LABEL_CLASS}>Nombre *</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="ej. Sofía"
              className={AUTH_INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <label className={AUTH_LABEL_CLASS}>Apellidos *</label>
            <input
              type="text"
              required
              value={form.lastName}
              onChange={(e) => setForm({ ...form, lastName: e.target.value })}
              placeholder="ej. Alcocer"
              className={AUTH_INPUT_CLASS}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className={AUTH_LABEL_CLASS}>Correo Electrónico *</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="sofia@ejemplo.com"
              className={AUTH_INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <label className={AUTH_LABEL_CLASS}>Teléfono Móvil</label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+52 55 1234 5678"
              className={AUTH_INPUT_CLASS}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className={AUTH_LABEL_CLASS}>Contraseña *</label>
            <input
              type="password"
              required
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="••••••••••••"
              className={AUTH_INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <label className={AUTH_LABEL_CLASS}>Confirmar Contraseña *</label>
            <input
              type="password"
              required
              value={form.confirmPassword}
              onChange={(e) =>
                setForm({ ...form, confirmPassword: e.target.value })
              }
              placeholder="••••••••••••"
              className={AUTH_INPUT_CLASS}
            />
          </div>
        </div>

        {/* Checkboxes required by Mexican regulations */}
        <div className="space-y-3 pt-2 text-xs font-sans text-on-surface-variant">
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              required
              checked={form.acceptedTerms}
              onChange={(e) =>
                setForm({ ...form, acceptedTerms: e.target.checked })
              }
              className="mt-0.5 accent-primary rounded cursor-pointer"
            />
            <span>
              Acepto los{" "}
              <Link
                href="/aviso-legal#terminos"
                className="text-primary hover:underline font-semibold"
              >
                Términos y Condiciones
              </Link>{" "}
              y la{" "}
              <Link
                href="/aviso-legal#privacidad"
                className="text-primary hover:underline font-semibold"
              >
                Política de Privacidad
              </Link>
              .
            </span>
          </label>

          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={form.consentDataProcessing}
              onChange={(e) =>
                setForm({ ...form, consentDataProcessing: e.target.checked })
              }
              className="mt-0.5 accent-primary rounded cursor-pointer"
            />
            <span>
              Consiento el tratamiento de mis datos de contacto para
              notificaciones del evento y finalidades adicionales.
            </span>
          </label>
        </div>

        <button
          type="submit"
          className="w-full py-4 rounded-xl bg-primary text-white font-sans text-xs uppercase tracking-[0.2em] font-bold hover:bg-accent-gold hover:text-on-surface transition-all duration-500 shadow-2xl active:scale-[0.98] mt-2 cursor-pointer"
        >
          Crear Cuenta & Comenzar
        </button>
      </form>
    </AuthEditorialShell>
  );
}

export default function RegistroPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <RegistroContent />
    </Suspense>
  );
}
