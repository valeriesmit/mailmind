"use client";

import { motion } from "framer-motion";
import type { Email, EmailCategory } from "@/data/emails";

interface EmailCardProps {
  email: Email;
  reason?: string;
  index: number;
}

const categoryColors: Record<EmailCategory, string> = {
  urgent: "bg-red-500/15 text-red-400 border-red-500/20",
  less_urgent: "bg-yellow-500/15 text-yellow-400 border-yellow-500/20",
  fyi_cc: "bg-blue-500/15 text-blue-400 border-blue-500/20",
  invoice: "bg-emerald-500/15 text-emerald-400 border-emerald-500/20",
  trash: "bg-zinc-500/15 text-zinc-400 border-zinc-500/20",
};

function getInitials(sender: string): string {
  const name = sender.split("@")[0];
  const parts = name.split(/[._-]/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

function getAvatarColor(sender: string): string {
  const colors = [
    "bg-lime/20 text-lime",
    "bg-emerald-500/20 text-emerald-400",
    "bg-blue-500/20 text-blue-400",
    "bg-purple-500/20 text-purple-400",
    "bg-orange-500/20 text-orange-400",
  ];
  const index = sender.charCodeAt(0) % colors.length;
  return colors[index];
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const isToday = date.toDateString() === now.toDateString();
  if (isToday) {
    return "Vandaag";
  }
  return date.toLocaleDateString("nl-NL", { day: "numeric", month: "short" });
}

export function EmailCard({ email, reason, index }: EmailCardProps) {
  const initials = getInitials(email.sender);
  const avatarColor = getAvatarColor(email.sender);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ scale: 1.005, backgroundColor: "rgba(255,255,255,0.04)" }}
      className="group relative flex gap-4 p-4 rounded-xl border border-white/[0.06] bg-zinc-900/60 cursor-pointer transition-colors"
    >
      {/* Unread indicator */}
      {!email.isRead && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-lime rounded-r-full" />
      )}

      {/* Avatar */}
      <div
        className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${avatarColor}`}
      >
        {initials}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1">
          <span
            className={`text-sm truncate ${email.isRead ? "text-zinc-400" : "text-white font-medium"}`}
          >
            {email.sender.split("@")[0].replace(/[._]/g, " ")}
          </span>
          <div className="flex items-center gap-2 flex-shrink-0">
            {email.hasAttachments && (
              <svg
                className="w-3.5 h-3.5 text-zinc-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                />
              </svg>
            )}
            <span className="text-xs text-zinc-500">
              {formatDate(email.date)}
            </span>
          </div>
        </div>

        <p
          className={`text-sm mb-1.5 truncate ${email.isRead ? "text-zinc-300" : "text-white font-medium"}`}
        >
          {email.subject}
        </p>

        <p className="text-xs text-zinc-500 truncate leading-relaxed">
          {email.preview}
        </p>

        {/* AI reason badge */}
        {reason && (
          <div className="mt-2 flex items-center gap-1.5">
            <div className="w-3 h-3 flex-shrink-0">
              <svg viewBox="0 0 24 24" fill="currentColor" className="text-lime/60">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" />
              </svg>
            </div>
            <span className="text-xs text-zinc-500 italic">{reason}</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
