"use client";

import React, { useState } from "react";
import { Gift } from "@/lib/auth-context";
import ImageUploadDropzone from "@/components/ui/ImageUploadDropzone";
import { DEFAULT_GIFT_IMAGE } from "./types";

interface GiftListTabProps {
  commissionPayer: "guests" | "hosts";
  onChangeCommissionPayer: (payer: "guests" | "hosts") => void;
  gifts: Gift[];
  onChangeGifts: (gifts: Gift[]) => void;
  onPublishEvent: () => void;
  isPublishing: boolean;
}

export default function GiftListTab({
  commissionPayer,
  onChangeCommissionPayer,
  gifts,
  onChangeGifts,
  onPublishEvent,
  isPublishing,
}: GiftListTabProps) {
  const [editingGiftId, setEditingGiftId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  const resetForm = () => {
    setEditingGiftId(null);
    setTitle("");
    setPrice("");
    setDescription("");
    setImage("");
  };

  const handleSaveGift = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const numericPrice = Math.max(0, Number(price) || 0);

    if (editingGiftId) {
      onChangeGifts(
        gifts.map((g) =>
          g.id === editingGiftId
            ? {
                ...g,
                title: title.trim(),
                targetPrice: numericPrice,
                description: description.trim(),
                image: image || g.image,
              }
            : g
        )
      );
    } else {
      const newGift: Gift = {
        id: `gift_${Date.now()}`,
        title: title.trim(),
        description:
          description.trim() ||
          "Aportación especial para celebrar este nuevo capítulo.",
        category: "Experiencias",
        targetPrice: numericPrice,
        currentAmount: 0,
        isFreeAmount: numericPrice === 0,
        image: image || DEFAULT_GIFT_IMAGE,
      };
      onChangeGifts([newGift, ...gifts]);
    }
    resetForm();
  };

  const handleEditGift = (gift: Gift) => {
    setEditingGiftId(gift.id);
    setTitle(gift.title);
    setPrice(String(gift.targetPrice));
    setDescription(gift.description);
    setImage(gift.image);
    const formEl = document.getElementById("anadir-regalo-form");
    formEl?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const handleDeleteGift = (id: string) => {
    onChangeGifts(gifts.filter((g) => g.id !== id));
    if (editingGiftId === id) resetForm();
  };

  return (
    <div className="space-y-12">
      {/* 1. Configuración de Pagos / Comisión */}
      <section className="relative z-10">
        <div className="layered-lines" />
        <div className="bg-surface-container-low p-8 sm:p-10 border border-muted-border rounded-xl relative overflow-hidden shadow-2xl">
          <div className="floating-gold-frame" />
          <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[36px] text-primary opacity-80">
                mail
              </span>
              <p className="font-sans text-xs font-semibold uppercase text-primary tracking-[0.2em]">
                Configuración de pagos
              </p>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-primary italic">
              ¿Quién asume la comisión?
            </h3>

            <div className="flex flex-wrap gap-5 pt-2">
              <label
                className={`flex items-center gap-4 p-4 border-2 rounded-xl bg-white cursor-pointer transition-all ${
                  commissionPayer === "guests"
                    ? "border-primary shadow-md"
                    : "border-accent-gold hover:bg-white/70"
                }`}
              >
                <input
                  type="radio"
                  name="comision"
                  checked={commissionPayer === "guests"}
                  onChange={() => onChangeCommissionPayer("guests")}
                  className="accent-primary w-4 h-4 cursor-pointer"
                />
                <span className="font-body text-sm sm:text-base text-on-surface">
                  Los invitados
                </span>
              </label>

              <label
                className={`flex items-center gap-4 p-4 border-2 rounded-xl bg-white cursor-pointer transition-all ${
                  commissionPayer === "hosts"
                    ? "border-primary shadow-md"
                    : "border-accent-gold hover:bg-white/70"
                }`}
              >
                <input
                  type="radio"
                  name="comision"
                  checked={commissionPayer === "hosts"}
                  onChange={() => onChangeCommissionPayer("hosts")}
                  className="accent-primary w-4 h-4 cursor-pointer"
                />
                <span className="font-body text-sm sm:text-base text-on-surface">
                  Yo (anfitriones)
                </span>
              </label>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Añadir Regalo */}
      <section className="relative z-10" id="anadir-regalo-form">
        <div className="layered-lines" />
        <form
          onSubmit={handleSaveGift}
          className="bg-white/85 backdrop-blur-sm p-8 sm:p-12 border border-muted-border rounded-xl relative overflow-hidden shadow-2xl"
        >
          <div className="floating-gold-frame" />
          <div className="relative z-10">
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-primary mb-8 sm:mb-10 italic flex items-center gap-4">
              <span>{editingGiftId ? "Editar Regalo" : "Añadir Regalo"}</span>
              <span className="material-symbols-outlined text-[36px] text-primary opacity-80">
                card_giftcard
              </span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
              <div className="space-y-6">
                <div className="flex flex-col gap-2">
                  <label className="font-sans text-xs font-semibold text-on-surface-variant uppercase tracking-wider">
                    Nombre del regalo *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Ej. Vajilla de Porcelana"
                    className="w-full border-b border-muted-border focus:border-primary focus:outline-none bg-transparent py-2 font-body text-base text-on-surface placeholder:text-on-surface-variant/50"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="font-sans text-xs font-semibold text-on-surface-variant uppercase tracking-wider">
                    Precio (MXN) *
                  </label>
                  <input
                    type="number"
                    min={0}
                    step="any"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="4500"
                    className="w-full border-b border-muted-border focus:border-primary focus:outline-none bg-transparent py-2 font-body text-base text-on-surface placeholder:text-on-surface-variant/50"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="font-sans text-xs font-semibold text-on-surface-variant uppercase tracking-wider">
                    Descripción
                  </label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Breve mensaje sobre este regalo..."
                    className="w-full border-b border-muted-border focus:border-primary focus:outline-none bg-transparent py-2 font-body text-base text-on-surface placeholder:text-on-surface-variant/50 resize-none"
                  />
                </div>
              </div>

              <div>
                <ImageUploadDropzone
                  value={image}
                  onChange={(url) => setImage(url)}
                  folder="gifts"
                  label="Subir Imagen del Regalo"
                  helperText="JPG, PNG o WEBP (máx. 10 MB)"
                  aspectRatio="video"
                />
              </div>
            </div>

            <div className="mt-10 flex flex-wrap justify-end items-center gap-4">
              {editingGiftId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-primary font-sans text-xs font-semibold uppercase tracking-widest underline underline-offset-4 cursor-pointer"
                >
                  Cancelar edición
                </button>
              )}
              <button
                type="submit"
                className="bg-primary text-white px-10 py-4 font-sans text-xs font-semibold uppercase tracking-widest rounded-xl hover:bg-primary-container transition-all shadow-2xl cursor-pointer"
              >
                {editingGiftId ? "Actualizar Regalo" : "Guardar Regalo"}
              </button>
            </div>
          </div>
        </form>
      </section>

      {/* 3. Mis Regalos */}
      <div className="relative py-4">
        <h3 className="font-serif text-3xl sm:text-4xl font-bold text-primary bg-background pr-6 inline-flex items-center gap-3 relative z-10">
          <span>Mis Regalos</span>
          <span className="material-symbols-outlined text-[34px] text-primary opacity-80">
            auto_awesome
          </span>
        </h3>
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-primary/20 -z-0" />
      </div>

      {gifts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {gifts.map((gift) => (
            <div key={gift.id} className="relative z-10">
              <div className="bg-white p-4 border border-muted-border rounded-xl relative overflow-hidden aspect-[4/5] flex flex-col shadow-2xl">
                <div className="floating-gold-frame !inset-2" />
                <div className="flex-1 overflow-hidden rounded-lg mb-4 relative z-10">
                  <img
                    alt={gift.title}
                    className="w-full h-full object-cover"
                    src={gift.image}
                  />
                </div>
                <div className="space-y-1 relative z-30 px-1 pb-1">
                  <h4 className="font-serif text-xl font-semibold text-primary line-clamp-1">
                    {gift.title}
                  </h4>
                  <p className="font-sans text-sm text-on-surface-variant font-bold">
                    ${gift.targetPrice.toLocaleString("es-MX")} MXN
                  </p>
                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => handleEditGift(gift)}
                      className="font-sans text-xs uppercase tracking-widest text-primary font-semibold underline cursor-pointer"
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteGift(gift.id)}
                      className="font-sans text-xs uppercase tracking-widest text-rose-600 hover:underline cursor-pointer"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 px-6 bg-white/70 rounded-xl border border-dashed border-accent-gold">
          <p className="font-body text-on-surface-variant italic">
            Aún no has agregado regalos. Añade tu primer regalo arriba.
          </p>
        </div>
      )}

      {/* Final Save & Publish Button */}
      <div className="flex justify-end pt-6 border-t border-muted-border">
        <button
          type="button"
          disabled={isPublishing}
          onClick={onPublishEvent}
          className="bg-primary text-white px-10 py-4 rounded-full font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] shadow-2xl hover:bg-primary-container transition-all flex items-center gap-3 cursor-pointer disabled:opacity-60"
        >
          <span>
            {isPublishing
              ? "Publicando evento..."
              : "Guardar y Publicar Evento"}
          </span>
          <span className="material-symbols-outlined text-base">
            arrow_forward
          </span>
        </button>
      </div>
    </div>
  );
}

