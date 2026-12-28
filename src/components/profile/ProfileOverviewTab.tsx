"use client";

import React, { useMemo, useState } from "react";
import { EventData } from "@/lib/auth-context";

interface GuestRow {
  id: string;
  name: string;
  confirmed: boolean;
  message: string;
  email?: string;
  guestsCount?: number;
}

interface ProfileOverviewTabProps {
  hostEvents: EventData[];
  totalRecaudado: number;
  onGoToBank: () => void;
}

export default function ProfileOverviewTab({
  hostEvents,
  totalRecaudado,
  onGoToBank,
}: ProfileOverviewTabProps) {
  const [addedGuests, setAddedGuests] = useState<GuestRow[]>([]);
  const [showAddGuest, setShowAddGuest] = useState(false);
  const [newGuestName, setNewGuestName] = useState("");
  const [newGuestEmail, setNewGuestEmail] = useState("");
  const [newGuestStatus, setNewGuestStatus] = useState<"confirmed" | "pending">(
    "pending"
  );
  const [selectedGuest, setSelectedGuest] = useState<GuestRow | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [withdrawalRequested, setWithdrawalRequested] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const confirmedCount = useMemo(() => {
    const fromRsvps = hostEvents.reduce(
      (sum, ev) =>
        sum +
        ev.rsvps
          .filter((r) => r.attending)
          .reduce((acc, r) => acc + (r.guestsCount || 1), 0),
      0
    );
    const fromAdded = addedGuests.filter((g) => g.confirmed).length;
    return fromRsvps + fromAdded;
  }, [hostEvents, addedGuests]);

  const giftsReceivedCount = useMemo(() => {
    return hostEvents.reduce(
      (sum, ev) => sum + ev.gifts.filter((g) => g.currentAmount > 0).length,
      0
    );
  }, [hostEvents]);

  const guestRows = useMemo<GuestRow[]>(() => {
    const fromEvents: GuestRow[] = hostEvents.flatMap((ev) =>
      ev.rsvps.map((r) => {
        const matchingDed = ev.dedicatorias.find((d) =>
          d.authorName.toLowerCase().includes(r.name.split(" ")[0].toLowerCase())
        );
        return {
          id: r.id,
          name: r.name,
          confirmed: r.attending,
          message: matchingDed ? `"${matchingDed.message}"` : "—",
          email: r.email,
          guestsCount: r.guestsCount,
        };
      })
    );

    const extraDeds: GuestRow[] = hostEvents.flatMap((ev) =>
      ev.dedicatorias
        .filter(
          (d) =>
            !fromEvents.some((f) =>
              f.name.toLowerCase().includes(d.authorName.split(" ")[0].toLowerCase())
            )
        )
        .map((d) => ({
          id: d.id,
          name: d.authorName,
          confirmed: true,
          message: `"${d.message}"`,
        }))
    );

    const combined = [...addedGuests, ...fromEvents, ...extraDeds];
    if (combined.length > 0) return combined;

    return [
      {
        id: "demo_guest_1",
        name: "Sofía García",
        confirmed: true,
        message: '"¡Muchas felicidades! No podemos esperar..."',
        guestsCount: 2,
      },
      {
        id: "demo_guest_2",
        name: "Ricardo Luna",
        confirmed: false,
        message: "—",
        guestsCount: 1,
      },
    ];
  }, [hostEvents, addedGuests]);

  const handleAddGuest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGuestName.trim()) return;
    setAddedGuests((prev) => [
      {
        id: `guest_${Date.now()}`,
        name: newGuestName.trim(),
        email: newGuestEmail.trim() || undefined,
        confirmed: newGuestStatus === "confirmed",
        message: "—",
        guestsCount: 1,
      },
      ...prev,
    ]);
    setNewGuestName("");
    setNewGuestEmail("");
    setNewGuestStatus("pending");
    setShowAddGuest(false);
    showToast("Invitado añadido a tu lista.");
  };

  const handleSendInvitation = async () => {
    const primarySlug = hostEvents[0]?.slug || "boda-erika-jose-luis";
    const shareUrl =
      typeof window !== "undefined"
        ? `${window.location.origin}/evento/${primarySlug}`
        : `/evento/${primarySlug}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast("Enlace de invitación copiado para compartir con tus invitados.");
    } catch {
      showToast("Enlace listo para compartir.");
    }
  };

  return (
    <div>
      <div className="mb-10 md:mb-12 border-b border-muted-border pb-6 flex flex-col sm:flex-row justify-between sm:items-end gap-4">
        <div>
          <h1 className="font-serif text-4xl sm:text-5xl text-primary italic font-bold leading-tight mb-2">
            Panel de Control
          </h1>
          <p className="font-body text-base sm:text-lg text-on-surface-variant italic">
            Gestiona tu información personal y documentos de verificación.
          </p>
        </div>
        <div className="hidden md:block shrink-0">
          <span className="text-accent-gold font-sans text-xs font-semibold italic uppercase tracking-[0.2em]">
            Expediente N° 2026-001
          </span>
        </div>
      </div>

      {toastMessage && (
        <div className="mb-8 px-5 py-3.5 rounded-lg bg-surface-container-low border border-accent-gold text-xs font-sans font-semibold text-primary flex items-center gap-2">
          <span className="material-symbols-outlined text-base">check_circle</span>
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="space-y-14">
        {/* Estadísticas del Evento */}
        <section>
          <div className="flex items-center gap-3 mb-6 sm:mb-8">
            <div className="w-10 h-[1px] bg-accent-gold" />
            <h3 className="font-sans text-xs sm:text-sm font-semibold text-accent-gold uppercase tracking-[0.3em]">
              Estadísticas del Evento
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="p-7 sm:p-8 border border-muted-border rounded-lg text-center bg-white">
              <p className="font-sans text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                Invitados Confirmados
              </p>
              <p className="font-serif text-4xl sm:text-5xl text-primary italic font-bold">
                {confirmedCount}
              </p>
            </div>

            <div className="p-7 sm:p-8 border border-muted-border rounded-lg text-center bg-white">
              <p className="font-sans text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                Regalos Recibidos
              </p>
              <p className="font-serif text-4xl sm:text-5xl text-primary italic font-bold">
                {giftsReceivedCount}
              </p>
            </div>

            <div className="p-7 sm:p-8 border border-muted-border rounded-lg text-center bg-white">
              <p className="font-sans text-xs text-on-surface-variant uppercase tracking-wider mb-2">
                Dinero Recaudado
              </p>
              <p className="font-serif text-3xl sm:text-4xl text-primary italic font-bold">
                ${totalRecaudado.toLocaleString("es-MX")}{" "}
                <span className="text-base sm:text-lg font-normal">MXN</span>
              </p>
            </div>
          </div>
        </section>

        {/* Gestión de Invitados */}
        <section>
          <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4 mb-6 sm:mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-[1px] bg-accent-gold" />
              <h3 className="font-sans text-xs sm:text-sm font-semibold text-accent-gold uppercase tracking-[0.3em]">
                Gestión de Invitados
              </h3>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setShowAddGuest((prev) => !prev)}
                className="px-5 py-2 border border-accent-gold text-accent-gold font-sans text-xs font-semibold uppercase tracking-wider rounded-lg hover:bg-accent-gold hover:text-ink-black transition-all cursor-pointer"
              >
                + Añadir Invitado
              </button>
              <button
                type="button"
                onClick={handleSendInvitation}
                className="px-5 py-2 bg-accent-gold text-ink-black font-sans text-xs font-semibold uppercase tracking-wider rounded-lg hover:opacity-90 transition-all cursor-pointer"
              >
                Enviar Invitación
              </button>
            </div>
          </div>

          {showAddGuest && (
            <form
              onSubmit={handleAddGuest}
              className="mb-6 p-5 rounded-lg border border-accent-gold bg-surface-container-low/70 grid grid-cols-1 sm:grid-cols-4 gap-4 items-end"
            >
              <div>
                <label className="block font-sans text-[11px] uppercase tracking-wider text-on-surface-variant mb-1">
                  Nombre *
                </label>
                <input
                  type="text"
                  required
                  value={newGuestName}
                  onChange={(e) => setNewGuestName(e.target.value)}
                  placeholder="Ej. Sofía García"
                  className="w-full bg-white border border-muted-border rounded-lg px-3 py-2 text-sm font-body focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block font-sans text-[11px] uppercase tracking-wider text-on-surface-variant mb-1">
                  Correo
                </label>
                <input
                  type="email"
                  value={newGuestEmail}
                  onChange={(e) => setNewGuestEmail(e.target.value)}
                  placeholder="invitado@ejemplo.com"
                  className="w-full bg-white border border-muted-border rounded-lg px-3 py-2 text-sm font-body focus:outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block font-sans text-[11px] uppercase tracking-wider text-on-surface-variant mb-1">
                  Estado
                </label>
                <select
                  value={newGuestStatus}
                  onChange={(e) =>
                    setNewGuestStatus(
                      e.target.value as "confirmed" | "pending"
                    )
                  }
                  className="w-full bg-white border border-muted-border rounded-lg px-3 py-2 text-sm font-body focus:outline-none focus:border-primary"
                >
                  <option value="pending">Pendiente</option>
                  <option value="confirmed">Confirmado</option>
                </select>
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 bg-primary text-white rounded-lg font-sans text-xs font-semibold uppercase tracking-widest hover:opacity-90 cursor-pointer"
              >
                Agregar
              </button>
            </form>
          )}

          <div className="overflow-x-auto border border-muted-border rounded-lg">
            <table className="w-full text-left border-collapse min-w-[560px]">
              <thead className="bg-surface-container">
                <tr>
                  <th className="p-4 font-sans text-xs font-semibold text-on-surface-variant uppercase tracking-wider border-b border-muted-border">
                    Nombre
                  </th>
                  <th className="p-4 font-sans text-xs font-semibold text-on-surface-variant uppercase tracking-wider border-b border-muted-border">
                    Confirmación
                  </th>
                  <th className="p-4 font-sans text-xs font-semibold text-on-surface-variant uppercase tracking-wider border-b border-muted-border">
                    Dedicatoria
                  </th>
                  <th className="p-4 font-sans text-xs font-semibold text-on-surface-variant uppercase tracking-wider border-b border-muted-border">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white">
                {guestRows.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-muted-border last:border-b-0"
                  >
                    <td className="p-4 font-body text-sm sm:text-base text-ink-black">
                      {row.name}
                    </td>
                    <td className="p-4">
                      {row.confirmed ? (
                        <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-[11px] font-sans font-bold uppercase tracking-wider">
                          Confirmado
                        </span>
                      ) : (
                        <span className="px-3 py-1 bg-surface-container text-on-surface-variant rounded-full text-[11px] font-sans font-bold uppercase tracking-wider">
                          Pendiente
                        </span>
                      )}
                    </td>
                    <td className="p-4 font-body text-sm italic text-on-surface-variant max-w-xs truncate">
                      {row.message}
                    </td>
                    <td className="p-4">
                      <button
                        type="button"
                        onClick={() => setSelectedGuest(row)}
                        className="text-primary hover:underline font-sans text-xs font-semibold uppercase tracking-wider cursor-pointer"
                      >
                        Ver
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {selectedGuest && (
            <div className="mt-4 p-5 rounded-lg bg-surface-container-low border border-accent-gold flex flex-col sm:flex-row justify-between items-start gap-4">
              <div className="space-y-1">
                <p className="font-sans text-[11px] uppercase tracking-widest text-accent-gold font-bold">
                  Detalle de Invitado
                </p>
                <p className="font-serif text-xl font-bold text-primary">
                  {selectedGuest.name}
                </p>
                {selectedGuest.email && (
                  <p className="font-sans text-xs text-on-surface-variant">
                    {selectedGuest.email}
                  </p>
                )}
                <p className="font-body text-sm italic text-on-surface pt-1">
                  {selectedGuest.message !== "—"
                    ? selectedGuest.message
                    : "Sin dedicatoria registrada aún."}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedGuest(null)}
                className="text-xs font-sans uppercase tracking-wider text-on-surface-variant hover:text-primary cursor-pointer"
              >
                Cerrar
              </button>
            </div>
          )}
        </section>

        {/* Solicitud de Fondos */}
        <section className="p-6 sm:p-8 border border-primary/20 bg-white rounded-lg">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 sm:gap-8">
            <div className="flex-1 text-center md:text-left">
              <h3 className="font-serif text-2xl text-primary italic font-semibold mb-2">
                Solicitud de Fondos
              </h3>
              <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed">
                Tus fondos están listos para ser transferidos. El proceso de
                liquidación toma de 3 a 5 días hábiles una vez solicitada.
              </p>
              <button
                type="button"
                onClick={onGoToBank}
                className="mt-3 text-xs font-sans uppercase tracking-widest text-primary underline hover:opacity-80 cursor-pointer"
              >
                Revisar cuenta bancaria vinculada
              </button>
            </div>

            <div className="text-center md:text-right shrink-0">
              <p className="font-sans text-xs text-on-surface-variant uppercase tracking-wider mb-1">
                Fondos Disponibles
              </p>
              <p className="font-serif text-3xl sm:text-4xl text-primary italic font-bold mb-4">
                $
                {totalRecaudado.toLocaleString("es-MX", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </p>
              <button
                type="button"
                onClick={() => {
                  setWithdrawalRequested(true);
                  showToast(
                    "Solicitud de retiro registrada. Recibirás tu transferencia en 3 a 5 días hábiles."
                  );
                }}
                className="px-10 py-3 bg-primary text-white font-sans text-xs font-semibold uppercase tracking-widest rounded-lg hover:bg-primary-container transition-all shadow-lg cursor-pointer"
              >
                {withdrawalRequested ? "Retiro Solicitado" : "Solicitar Retiro"}
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

