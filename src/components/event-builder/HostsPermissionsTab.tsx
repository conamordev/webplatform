"use client";

import React, { useState } from "react";
import { HostMember } from "./types";

interface HostsPermissionsTabProps {
  hosts: HostMember[];
  onChangeHosts: (hosts: HostMember[]) => void;
  onNext: () => void;
}

export default function HostsPermissionsTab({
  hosts,
  onChangeHosts,
  onNext,
}: HostsPermissionsTabProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Co-host");
  const [permission, setPermission] =
    useState<HostMember["permission"]>("Editar / Gestionar");

  const resetForm = () => {
    setName("");
    setEmail("");
    setRole("Co-host");
    setPermission("Editar / Gestionar");
    setEditingId(null);
    setShowAddForm(false);
  };

  const handleEdit = (host: HostMember) => {
    setEditingId(host.id);
    setName(host.name);
    setEmail(host.email);
    setRole(host.role);
    setPermission(host.permission);
    setShowAddForm(true);
  };

  const handleDelete = (id: string) => {
    onChangeHosts(hosts.filter((h) => h.id !== id));
  };

  const handleSaveHost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    if (editingId) {
      onChangeHosts(
        hosts.map((h) =>
          h.id === editingId
            ? { ...h, name: name.trim(), email: email.trim(), role, permission }
            : h
        )
      );
    } else {
      const nextHost: HostMember = {
        id: `host_${Date.now()}`,
        name: name.trim(),
        email: email.trim(),
        role,
        permission,
      };
      onChangeHosts([...hosts, nextHost]);
    }
    resetForm();
  };

  return (
    <div className="space-y-14">
      {/* Hosts Table Card */}
      <section className="relative z-10">
        <div className="layered-lines" />
        <div className="bg-white/85 backdrop-blur-sm p-6 sm:p-10 md:p-12 border border-muted-border rounded-xl relative overflow-hidden shadow-2xl">
          <div className="floating-gold-frame" />

          <div className="relative z-10">
            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[600px]">
                <thead>
                  <tr className="border-b border-accent-gold/40">
                    <th className="pb-5 font-sans text-xs font-semibold uppercase text-accent-gold tracking-[0.2em]">
                      Persona
                    </th>
                    <th className="pb-5 font-sans text-xs font-semibold uppercase text-accent-gold tracking-[0.2em]">
                      Rol
                    </th>
                    <th className="pb-5 font-sans text-xs font-semibold uppercase text-accent-gold tracking-[0.2em]">
                      Permisos
                    </th>
                    <th className="pb-5 font-sans text-xs font-semibold uppercase text-accent-gold tracking-[0.2em] text-right">
                      Acciones
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-muted-border/40">
                  {hosts.map((host) => (
                    <tr key={host.id} className="group">
                      <td className="py-6 sm:py-8 pr-4">
                        <div className="flex items-center gap-4">
                          <div
                            className={`w-12 h-12 rounded-full flex items-center justify-center font-serif font-bold text-lg shrink-0 ${
                              host.isOwner
                                ? "bg-rosa-petalo/50 text-primary"
                                : "bg-durazno/35 text-primary"
                            }`}
                          >
                            {host.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-serif text-lg sm:text-xl font-semibold text-primary">
                              {host.name}
                            </p>
                            <p className="font-sans text-xs text-on-surface-variant opacity-75">
                              {host.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-6 sm:py-8 pr-4 font-body text-sm sm:text-base text-on-surface italic">
                        {host.role}
                      </td>
                      <td className="py-6 sm:py-8 pr-4">
                        <span
                          className={`px-3 py-1 rounded-full text-[11px] font-sans font-semibold uppercase tracking-wider border ${
                            host.permission === "Acceso Total"
                              ? "bg-primary/5 border-primary/20 text-primary"
                              : "bg-accent-gold/20 border-accent-gold/60 text-on-surface"
                          }`}
                        >
                          {host.permission}
                        </span>
                      </td>
                      <td className="py-6 sm:py-8 text-right space-x-2">
                        <button
                          type="button"
                          onClick={() => handleEdit(host)}
                          title="Editar anfitrión"
                          className="text-primary/75 hover:text-primary transition-colors p-1 cursor-pointer"
                        >
                          <span className="material-symbols-outlined">
                            {host.isOwner ? "settings" : "edit"}
                          </span>
                        </button>
                        {!host.isOwner && (
                          <button
                            type="button"
                            onClick={() => handleDelete(host.id)}
                            title="Eliminar anfitrión"
                            className="text-rose-600 hover:text-rose-800 transition-colors p-1 cursor-pointer"
                          >
                            <span className="material-symbols-outlined">
                              delete
                            </span>
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Add / Edit Host Inline Panel */}
            {showAddForm ? (
              <form
                onSubmit={handleSaveHost}
                className="mt-8 p-6 sm:p-8 rounded-xl bg-background/60 border border-accent-gold/60 space-y-5"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-serif text-xl font-semibold text-primary italic">
                    {editingId ? "Editar anfitrión" : "Nuevo anfitrión"}
                  </h4>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="text-on-surface-variant hover:text-primary cursor-pointer"
                  >
                    <span className="material-symbols-outlined">close</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-sans text-[11px] font-semibold uppercase tracking-widest text-primary mb-1.5">
                      Nombre completo *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ej. María Morales"
                      className="w-full bg-white border border-muted-border rounded-xl px-4 py-2.5 text-sm font-body focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-sans text-[11px] font-semibold uppercase tracking-widest text-primary mb-1.5">
                      Correo electrónico *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="maria@ejemplo.com"
                      className="w-full bg-white border border-muted-border rounded-xl px-4 py-2.5 text-sm font-body focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-sans text-[11px] font-semibold uppercase tracking-widest text-primary mb-1.5">
                      Rol
                    </label>
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full bg-white border border-muted-border rounded-xl px-4 py-2.5 text-sm font-body focus:border-primary focus:outline-none"
                    >
                      <option value="Propietario / Host">Propietario / Host</option>
                      <option value="Co-host">Co-host</option>
                      <option value="Wedding Planner">Wedding Planner</option>
                      <option value="Colaborador">Colaborador</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-sans text-[11px] font-semibold uppercase tracking-widest text-primary mb-1.5">
                      Permisos
                    </label>
                    <select
                      value={permission}
                      onChange={(e) =>
                        setPermission(e.target.value as HostMember["permission"])
                      }
                      className="w-full bg-white border border-muted-border rounded-xl px-4 py-2.5 text-sm font-body focus:border-primary focus:outline-none"
                    >
                      <option value="Acceso Total">Acceso Total</option>
                      <option value="Editar / Gestionar">Editar / Gestionar</option>
                      <option value="Solo Lectura">Solo Lectura</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end gap-4 pt-2">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="font-sans text-xs uppercase tracking-widest text-primary underline underline-offset-4 cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-7 py-2.5 rounded-xl bg-primary text-white font-sans text-xs font-semibold uppercase tracking-widest hover:bg-primary-container transition-all cursor-pointer"
                  >
                    {editingId ? "Guardar cambios" : "Añadir anfitrión"}
                  </button>
                </div>
              </form>
            ) : (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAddForm(true)}
                  className="group flex items-center gap-3 px-8 py-4 border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300 rounded-full cursor-pointer"
                >
                  <span className="material-symbols-outlined group-hover:rotate-90 transition-transform">
                    add
                  </span>
                  <span className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-widest">
                    Agregar nuevo anfitrión
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Next CTA */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={onNext}
          className="bg-primary text-white px-8 py-4 rounded-xl font-sans text-xs sm:text-sm font-semibold uppercase tracking-widest hover:bg-primary-container transition-all duration-300 shadow-2xl flex items-center gap-2 cursor-pointer"
        >
          <span>SIGUIENTE</span>
          <span className="material-symbols-outlined">chevron_right</span>
        </button>
      </div>

      {/* Security Banner */}
      <section className="max-w-4xl mx-auto">
        <div className="bg-primary/5 p-6 sm:p-8 border-l-4 border-primary rounded-r-xl flex items-start gap-5 sm:gap-6 italic">
          <span className="material-symbols-outlined text-primary text-3xl mt-0.5 shrink-0">
            security
          </span>
          <p className="font-body text-sm sm:text-base text-on-surface leading-relaxed">
            Los anfitriones con permisos de edición podrán modificar detalles
            del evento, lista de regalos y la web del evento. Asegúrate de
            otorgar permisos solo a personas de confianza.
          </p>
        </div>
      </section>
    </div>
  );
}

