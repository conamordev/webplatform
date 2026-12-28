"use client";

import React, { useState } from "react";
import { UserProfile } from "@/lib/auth-context";

interface ProfileAccountTabProps {
  user: UserProfile;
  onGoToEvents: () => void;
}

export default function ProfileAccountTab({
  user,
  onGoToEvents,
}: ProfileAccountTabProps) {
  const [editingPassword, setEditingPassword] = useState(false);
  const [passwords, setPasswords] = useState({
    current: "",
    newPass: "",
    confirm: "",
  });
  const [passwordStatus, setPasswordStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwords.newPass || passwords.newPass.length < 6) {
      setPasswordStatus({
        type: "error",
        text: "La nueva contraseña debe tener al menos 6 caracteres.",
      });
      return;
    }
    if (passwords.newPass !== passwords.confirm) {
      setPasswordStatus({
        type: "error",
        text: "Las contraseñas no coinciden.",
      });
      return;
    }
    setPasswordStatus({
      type: "success",
      text: "Tu contraseña ha sido actualizada correctamente.",
    });
    setPasswords({ current: "", newPass: "", confirm: "" });
    setEditingPassword(false);
    setTimeout(() => setPasswordStatus(null), 3500);
  };

  return (
    <div>
      <header className="mb-10 sm:mb-12">
        <h1 className="font-serif text-4xl sm:text-5xl text-primary font-bold mb-6">
          Mi cuenta
        </h1>
        <div className="bg-surface-container-low/70 border border-primary/20 rounded-lg p-4 flex items-center gap-3 max-w-md">
          <span className="material-symbols-outlined text-primary">
            check_circle
          </span>
          <p className="font-body text-sm sm:text-base text-on-surface">
            Creada el 29/4/2026.
          </p>
        </div>
      </header>

      <div className="max-w-3xl space-y-12">
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] items-baseline gap-2 sm:gap-4">
            <span className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-widest text-primary">
              Usuario:
            </span>
            <span className="font-body text-lg sm:text-xl text-on-surface">
              {user.name} {user.lastName}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] items-baseline gap-2 sm:gap-4">
            <span className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-widest text-primary">
              Correo registrado:
            </span>
            <span className="font-body text-lg sm:text-xl text-on-surface break-all">
              {user.email}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-[200px_1fr] items-center gap-2 sm:gap-4">
            <span className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-widest text-primary">
              Contraseña:
            </span>
            <div className="flex items-center gap-4">
              <span className="font-body text-lg sm:text-xl text-on-surface tracking-widest">
                **********
              </span>
              <button
                type="button"
                onClick={() => {
                  setEditingPassword((prev) => !prev);
                  setPasswordStatus(null);
                }}
                className="border border-muted-border px-4 py-1 font-sans text-xs font-semibold uppercase tracking-widest hover:bg-surface-container-low hover:border-primary hover:text-primary transition-colors rounded cursor-pointer"
              >
                {editingPassword ? "Cancelar" : "Cambiar"}
              </button>
            </div>
          </div>

          {passwordStatus && (
            <div
              className={`p-3.5 rounded-lg text-xs font-sans font-semibold border ${
                passwordStatus.type === "success"
                  ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                  : "bg-rose-50 border-rose-200 text-rose-800"
              }`}
            >
              {passwordStatus.text}
            </div>
          )}

          {editingPassword && (
            <form
              onSubmit={handlePasswordSubmit}
              className="p-6 rounded-lg bg-surface-container-low/70 border border-muted-border space-y-5 max-w-lg"
            >
              <div>
                <label className="block font-sans text-xs uppercase tracking-wider text-on-surface-variant mb-1.5">
                  Contraseña actual
                </label>
                <input
                  type="password"
                  required
                  value={passwords.current}
                  onChange={(e) =>
                    setPasswords({ ...passwords, current: e.target.value })
                  }
                  placeholder="••••••••••••"
                  className="w-full bg-white border border-muted-border rounded-lg px-4 py-2.5 text-sm outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block font-sans text-xs uppercase tracking-wider text-on-surface-variant mb-1.5">
                  Nueva contraseña
                </label>
                <input
                  type="password"
                  required
                  value={passwords.newPass}
                  onChange={(e) =>
                    setPasswords({ ...passwords, newPass: e.target.value })
                  }
                  placeholder="Mínimo 6 caracteres"
                  className="w-full bg-white border border-muted-border rounded-lg px-4 py-2.5 text-sm outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block font-sans text-xs uppercase tracking-wider text-on-surface-variant mb-1.5">
                  Confirmar nueva contraseña
                </label>
                <input
                  type="password"
                  required
                  value={passwords.confirm}
                  onChange={(e) =>
                    setPasswords({ ...passwords, confirm: e.target.value })
                  }
                  placeholder="Repite tu nueva contraseña"
                  className="w-full bg-white border border-muted-border rounded-lg px-4 py-2.5 text-sm outline-none focus:border-primary"
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-primary text-white rounded-lg font-sans text-xs font-semibold uppercase tracking-widest hover:bg-primary-container cursor-pointer"
                >
                  Actualizar contraseña
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Eliminar cuenta */}
        <div className="pt-12 border-t border-muted-border">
          <h3 className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-ink-black mb-4">
            Eliminar cuenta
          </h3>
          <p className="font-body text-sm sm:text-base text-on-surface-variant italic mb-8 max-w-2xl leading-relaxed">
            Recuerda que esta acción es permanente y no reversible. Puedes
            ocultar los eventos donde eres anfitrión en la sección{" "}
            <button
              type="button"
              onClick={onGoToEvents}
              className="underline text-primary cursor-pointer"
            >
              Galería de eventos.
            </button>
          </p>

          {confirmDelete ? (
            <div className="p-5 rounded-lg bg-rose-50/70 border border-rose-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="font-sans text-xs text-rose-800">
                Para procesar la baja definitiva de tu cuenta y proteger tus
                fondos, contacta a nuestro Concierge desde la sección de Ayuda.
              </p>
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="px-4 py-2 rounded-lg border border-rose-300 text-rose-700 font-sans text-xs font-semibold uppercase tracking-wider shrink-0 cursor-pointer"
              >
                Entendido
              </button>
            </div>
          ) : (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-widest text-on-surface-variant opacity-60 hover:text-rose-700 hover:opacity-100 transition-all cursor-pointer"
              >
                Eliminar
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

