"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useAuth, UserProfile } from "@/lib/auth-context";
import ProfileSidebar, { ProfileTab } from "@/components/profile/ProfileSidebar";
import ProfileOverviewTab from "@/components/profile/ProfileOverviewTab";
import ProfilePersonalDataTab from "@/components/profile/ProfilePersonalDataTab";
import ProfileBankTab from "@/components/profile/ProfileBankTab";
import ProfileEventsTab from "@/components/profile/ProfileEventsTab";
import ProfileAccountTab from "@/components/profile/ProfileAccountTab";

const VALID_TABS: ProfileTab[] = [
  "resumen",
  "datos",
  "banco",
  "eventos",
  "cuenta",
];

function PerfilContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabQuery = searchParams.get("tab") as ProfileTab | null;

  const { user, updateUser, updateBankInfo, events, logout } = useAuth();

  const [activeTab, setActiveTab] = useState<ProfileTab>(
    tabQuery && VALID_TABS.includes(tabQuery) ? tabQuery : "resumen"
  );
  const [formData, setFormData] = useState<UserProfile>(user);
  const [saveAlert, setSaveAlert] = useState(false);

  useEffect(() => {
    setFormData(user);
  }, [user]);

  useEffect(() => {
    if (tabQuery && VALID_TABS.includes(tabQuery)) {
      setActiveTab(tabQuery);
    }
  }, [tabQuery]);

  const handleSelectTab = (tab: ProfileTab) => {
    setActiveTab(tab);
    setSaveAlert(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSaveData = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser(formData);
    setSaveAlert(true);
    setTimeout(() => setSaveAlert(false), 2500);
  };

  const handleSaveBank = (e: React.FormEvent) => {
    e.preventDefault();
    updateBankInfo(formData.bankInfo);
    setSaveAlert(true);
    setTimeout(() => setSaveAlert(false), 2500);
  };

  const handleDiscard = () => {
    setFormData(user);
  };

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  const hostEvents = events.filter((e) => e.isHost);
  const guestEvents = events.filter((e) => !e.isHost);

  const totalRecaudadoGlobal = hostEvents.reduce(
    (acc, ev) => acc + ev.gifts.reduce((gsum, g) => gsum + g.currentAmount, 0),
    0
  );

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface">
      <Navbar />

      <div className="flex-grow flex pt-20">
        {/* Desktop Fixed Sidebar + Main Area */}
        <div className="hidden md:block">
          <ProfileSidebar
            activeTab={activeTab}
            onSelectTab={handleSelectTab}
            onLogout={handleLogout}
          />
        </div>

        <main className="flex-grow md:ml-64 bg-surface-container-low min-h-full pt-12 md:pt-16 pb-20 px-4 sm:px-6 md:px-12">
          {/* Mobile Tab Bar */}
          <div className="md:hidden">
            <ProfileSidebar
              activeTab={activeTab}
              onSelectTab={handleSelectTab}
              onLogout={handleLogout}
            />
          </div>

          {saveAlert && (
            <div className="max-w-5xl mx-auto mb-6 px-5 py-3.5 rounded-lg bg-white border border-emerald-300 text-xs font-sans font-semibold text-emerald-800 flex items-center gap-2 shadow-sm">
              <span className="material-symbols-outlined text-base">
                check_circle
              </span>
              <span>Cambios guardados con éxito</span>
            </div>
          )}

          {/* Editorial Floating Crimson & Gold Frame Container */}
          <section className="relative max-w-5xl mx-auto">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute top-3 left-3 w-full h-full border border-primary/15 rounded-[12px] pointer-events-none"
            />
            <div className="bg-white/85 backdrop-blur-sm p-6 sm:p-10 md:p-12 border border-muted-border rounded-[12px] relative overflow-hidden shadow-sm">
              <div
                aria-hidden="true"
                className="absolute inset-3 sm:inset-4 border-2 border-accent-gold pointer-events-none z-20 rounded-[12px]"
              />

              <div className="relative z-10 p-2 sm:p-3">
                {activeTab === "resumen" && (
                  <ProfileOverviewTab
                    hostEvents={hostEvents}
                    totalRecaudado={totalRecaudadoGlobal}
                    onGoToBank={() => handleSelectTab("banco")}
                  />
                )}

                {activeTab === "datos" && (
                  <ProfilePersonalDataTab
                    formData={formData}
                    onChange={setFormData}
                    onDiscard={handleDiscard}
                    onSubmit={handleSaveData}
                  />
                )}

                {activeTab === "banco" && (
                  <ProfileBankTab
                    formData={formData}
                    onChange={setFormData}
                    onDiscard={handleDiscard}
                    onSubmit={handleSaveBank}
                  />
                )}

                {activeTab === "eventos" && (
                  <ProfileEventsTab
                    hostEvents={hostEvents}
                    guestEvents={guestEvents}
                  />
                )}

                {activeTab === "cuenta" && (
                  <ProfileAccountTab
                    user={user}
                    onGoToEvents={() => handleSelectTab("eventos")}
                  />
                )}
              </div>
            </div>
          </section>
        </main>
      </div>

      <div className="relative z-50">
        <Footer />
      </div>
    </div>
  );
}

export default function PerfilPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <PerfilContent />
    </Suspense>
  );
}
