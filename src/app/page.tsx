"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SAMPLE_EMAILS, MOCK_CLASSIFICATIONS } from "@/data/emails";
import type { EmailCategory, EmailClassification } from "@/data/emails";
import { EmailCard } from "@/components/EmailCard";

const TABS: { id: EmailCategory; label: string; icon: string }[] = [
  { id: "urgent", label: "Urgent", icon: "🔴" },
  { id: "less_urgent", label: "Minder Urgent", icon: "🟡" },
  { id: "fyi_cc", label: "CC / FYI", icon: "📋" },
  { id: "invoice", label: "Facturen", icon: "💰" },
  { id: "trash", label: "Prullenbak", icon: "🗑️" },
];

function SkeletonCard() {
  return (
    <div className="flex gap-4 p-4 rounded-xl border border-white/[0.06] bg-zinc-900/60">
      <div className="w-10 h-10 rounded-full bg-zinc-800 animate-pulse flex-shrink-0" />
      <div className="flex-1 space-y-2.5">
        <div className="flex justify-between">
          <div className="h-3 bg-zinc-800 rounded animate-pulse w-32" />
          <div className="h-3 bg-zinc-800 rounded animate-pulse w-12" />
        </div>
        <div className="h-3 bg-zinc-800 rounded animate-pulse w-48" />
        <div className="h-3 bg-zinc-800 rounded animate-pulse w-full" />
      </div>
    </div>
  );
}

export default function MailMindPage() {
  const [activeTab, setActiveTab] = useState<EmailCategory>("urgent");
  const [classifications, setClassifications] = useState<
    EmailClassification[]
  >(MOCK_CLASSIFICATIONS);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasLoaded, setHasLoaded] = useState(true);

  const classifyEmails = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/classify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ emails: SAMPLE_EMAILS }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? "Onbekende fout");
      }

      const data = await res.json();
      setClassifications(data.classifications);
      setHasLoaded(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Er is een fout opgetreden");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getClassificationForEmail = (emailId: string) =>
    classifications.find((c) => c.id === emailId);

  const emailsForTab = SAMPLE_EMAILS.filter((email) => {
    const classification = getClassificationForEmail(email.id);
    return classification?.category === activeTab;
  });

  const countForTab = (tab: EmailCategory) =>
    classifications.filter((c) => c.category === tab).length;

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-white/[0.06] px-6 py-4 sticky top-0 z-20 bg-black/90 backdrop-blur-md">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-lime rounded-xl flex items-center justify-center">
              <svg
                className="w-4 h-4 text-black"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-base font-semibold text-white">MailMind</h1>
              <p className="text-xs text-zinc-500">AI-gestuurde inbox</p>
            </div>
          </div>

          <motion.button
            onClick={classifyEmails}
            disabled={isLoading}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-4 py-2 bg-lime text-black text-sm font-semibold rounded-full disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
          >
            {isLoading ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                  className="w-3.5 h-3.5 border-2 border-black/30 border-t-black rounded-full"
                />
                Analyseren...
              </>
            ) : (
              <>
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
                {hasLoaded ? "Inbox vernieuwen" : "Inbox analyseren"}
              </>
            )}
          </motion.button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        {/* Hero / empty state before first load */}
        {!hasLoaded && !isLoading && !error && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center py-24 text-center"
          >
            <div className="w-20 h-20 rounded-3xl bg-lime/10 border border-lime/20 flex items-center justify-center mb-6">
              <svg
                className="w-9 h-9 text-lime"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">
              Klaar om te analyseren
            </h2>
            <p className="text-zinc-500 max-w-sm mb-8 text-sm leading-relaxed">
              Claude AI analyseert je {SAMPLE_EMAILS.length} e-mails en
              sorteert ze automatisch op prioriteit.
            </p>
            <motion.button
              onClick={classifyEmails}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-6 py-3 bg-lime text-black font-semibold rounded-full text-sm"
            >
              Analyseer mijn inbox
            </motion.button>
          </motion.div>
        )}

        {/* Loading skeleton */}
        {isLoading && (
          <div className="space-y-3">
            <div className="flex gap-2 mb-6">
              {TABS.map((t) => (
                <div
                  key={t.id}
                  className="h-9 w-24 rounded-full bg-zinc-900 animate-pulse"
                />
              ))}
            </div>
            {[...Array(5)].map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {/* Error state */}
        {error && !isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center py-20 text-center"
          >
            <div className="w-14 h-14 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-4">
              <svg
                className="w-6 h-6 text-red-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
            <p className="text-white font-medium mb-1">Analyse mislukt</p>
            <p className="text-zinc-500 text-sm mb-6 max-w-xs">{error}</p>
            <button
              onClick={classifyEmails}
              className="px-4 py-2 border border-white/10 rounded-full text-sm text-zinc-300 hover:border-white/20 transition-colors"
            >
              Opnieuw proberen
            </button>
          </motion.div>
        )}

        {/* Main content after classification */}
        {hasLoaded && !isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            {/* Stats bar */}
            <div className="flex items-center gap-4 mb-6 p-4 rounded-xl bg-zinc-900/40 border border-white/[0.06]">
              <div className="w-2 h-2 rounded-full bg-lime animate-pulse" />
              <span className="text-sm text-zinc-400">
                <span className="text-white font-medium">
                  {SAMPLE_EMAILS.length} e-mails
                </span>{" "}
                geclassificeerd door Claude AI
              </span>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 flex-wrap mb-6">
              {TABS.map((tab) => {
                const count = countForTab(tab.id);
                const isActive = activeTab === tab.id;
                return (
                  <motion.button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-lime text-black"
                        : "bg-zinc-900 text-zinc-400 border border-white/[0.06] hover:border-white/10 hover:text-zinc-200"
                    }`}
                  >
                    <span>{tab.icon}</span>
                    <span>{tab.label}</span>
                    {count > 0 && (
                      <span
                        className={`text-xs px-1.5 py-0.5 rounded-full font-semibold ${
                          isActive
                            ? "bg-black/20 text-black"
                            : "bg-white/[0.08] text-zinc-300"
                        }`}
                      >
                        {count}
                      </span>
                    )}
                  </motion.button>
                );
              })}
            </div>

            {/* Email list */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-2"
              >
                {emailsForTab.length === 0 ? (
                  <div className="flex flex-col items-center py-16 text-center">
                    <span className="text-4xl mb-4">
                      {TABS.find((t) => t.id === activeTab)?.icon}
                    </span>
                    <p className="text-zinc-400 font-medium mb-1">
                      Geen e-mails hier
                    </p>
                    <p className="text-zinc-600 text-sm">
                      Alle e-mails in deze categorie zijn verwerkt.
                    </p>
                  </div>
                ) : (
                  emailsForTab.map((email, i) => {
                    const classification = getClassificationForEmail(email.id);
                    return (
                      <EmailCard
                        key={email.id}
                        email={email}
                        reason={classification?.reason}
                        index={i}
                      />
                    );
                  })
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </main>
    </div>
  );
}
