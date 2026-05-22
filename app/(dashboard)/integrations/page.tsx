"use client";

import { useState } from "react";
import { toast } from "sonner";
import { X, CheckCircle2, AlertCircle } from "lucide-react";

// --- EXPANDED REAL SVG ICONS DATA ---
const ICONS = {
  google: (
    <svg className="h-10 w-10" viewBox="0 0 24 24">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  ),
  slack: (
    <svg className="h-10 w-10" viewBox="0 0 24 24">
      <path
        d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523 2.528 2.528 0 0 1-2.522-2.523 2.528 2.528 0 0 1 2.522-2.52h2.52v2.52zm1.263 0a2.528 2.528 0 0 1 2.52-2.52h5.044a2.528 2.528 0 0 1 2.521 2.52 2.528 2.528 0 0 1-2.521 2.523H8.825a2.528 2.528 0 0 1-2.52-2.523z"
        fill="#36C5F0"
      />
      <path
        d="M8.825 5.042a2.528 2.528 0 0 1-2.52-2.52A2.528 2.528 0 0 1 8.825 0a2.528 2.528 0 0 1 2.522 2.522v2.52H8.825zm0 1.263a2.528 2.528 0 0 1 2.522 2.52v5.044a2.528 2.528 0 0 1-2.522 2.521 2.528 2.528 0 0 1-2.52-2.521V8.825a2.528 2.528 0 0 1 2.52-2.52z"
        fill="#2EB67D"
      />
      <path
        d="M18.958 8.825a2.528 2.528 0 0 1 2.522-2.52 2.528 2.528 0 0 1 2.52 2.52 2.528 2.528 0 0 1-2.52 2.522h-2.522V8.825zm-1.263 0a2.528 2.528 0 0 1-2.522 2.52H10.13a2.528 2.528 0 0 1-2.522-2.52 2.528 2.528 0 0 1 2.522-2.522h5.043a2.528 2.528 0 0 1 2.522 2.522z"
        fill="#ECB22E"
      />
      <path
        d="M15.175 18.958a2.528 2.528 0 0 1 2.522 2.522 2.528 2.528 0 0 1-2.522 2.52 2.528 2.528 0 0 1-2.52-2.52v-2.522h2.52zm0-1.263a2.528 2.528 0 0 1-2.52 2.522v-5.043a2.528 2.528 0 0 1 2.52-2.522 2.528 2.528 0 0 1 2.522 2.522v5.043a2.528 2.528 0 0 1-2.522 2.521z"
        fill="#E01E5A"
      />
    </svg>
  ),
  notion: (
    <svg className="h-10 w-10" viewBox="0 0 24 24" fill="currentColor">
      <path d="M4.459 4.208c.739-.636 1.577-.751 2.441-.341L18.41 9.453c.783.376.843.704.843 1.251v8.52c0 .659-.221 1.011-.784 1.251l-11.45 5.25c-.718.318-1.503.228-2.203-.228L1.65 23.328c-.46-.318-.69-.728-.69-1.251V5.711c0-.659.273-1.114.821-1.388l2.678-1.115zm.69 2.521v14.45l2.441 1.456 10.05-4.576V8.406L5.149 6.729zm2.441 2.455h7.61v1.524H7.59V9.184zm0 3.048h7.61v1.524H7.59v-1.524zm0 3.047h5.326v1.524H7.59v-1.524z" />
    </svg>
  ),
  microsoft: (
    <svg className="h-10 w-10" viewBox="0 0 24 24">
      <path d="M11.4 24H0V12.6h11.4V24z" fill="#00a4ef" />
      <path d="M24 24H12.6V12.6H24V24z" fill="#ffb900" />
      <path d="M11.4 11.4H0V0h11.4v11.4z" fill="#f25022" />
      <path d="M24 11.4H12.6V0H24v11.4z" fill="#7fba00" />
    </svg>
  ),
  stripe: (
    <svg className="h-10 w-10" viewBox="0 0 24 24">
      <path
        d="M11.988 23.977c6.621 0 11.988-5.367 11.988-11.988S18.609 0 11.988 0 0 5.367 0 11.988s5.367 11.989 11.988 11.989z"
        fill="#6772E5"
      />
      <path
        d="M16.48 9.514c0-1.226-1.077-1.745-2.585-1.745-2.012 0-3.693.844-3.693.844l-.623-2.617s1.884-.716 4.195-.716c3.344 0 5.86 1.436 5.86 4.606 0 5.011-6.842 4.173-6.842 5.834 0 1.096 1.341 1.637 2.923 1.637 2.051 0 4.135-1.002 4.135-1.002l.666 2.684s-1.921.848-4.526.848c-3.618 0-6.197-1.554-6.197-4.821 0-5.184 6.689-4.277 6.689-5.552z"
        fill="#fff"
      />
    </svg>
  ),
  okta: (
    <svg className="h-10 w-10" viewBox="0 0 24 24">
      <circle
        cx="12"
        cy="12"
        r="10"
        fill="none"
        stroke="#007DC1"
        strokeWidth="4.5"
      />
    </svg>
  ),
  aws: (
    <svg className="h-10 w-10" viewBox="0 0 24 24" fill="#232F3E">
      <path d="M14.07 16.47c-1.89 1.15-4.48 1.83-6.9 1.83-2.53 0-4.66-.55-4.66-.55s2.91 3.51 7.37 3.51c3.87 0 6.69-2.06 6.69-2.06l-2.5-2.73zM21.96 17.5c-1.3-1.63-3.67-2.31-3.67-2.31l1.58 2.08-4.68-.42 3.03-3.61 1.44 1.88s3.47 1.44 2.3 2.38z" />
      <path d="M13.68 11.23c-.76-1.57-2.19-2.33-4.04-2.33-2.91 0-4.99 2.06-4.99 5.3 0 2.93 1.63 5.09 4.34 5.09 1.8 0 3.12-.76 3.99-1.87v1.6h3.19V6.02h-3.19v5.21zm-2.48 4.79c-1.39 0-2.34-.99-2.34-2.82 0-1.86.95-2.84 2.33-2.84 1.43 0 2.39.99 2.39 2.84 0 1.81-.95 2.82-2.38 2.82z" />
    </svg>
  ),
  zoom: (
    <svg className="h-10 w-10" viewBox="0 0 24 24">
      <path
        d="M17.062 14.192V9.588c0-.756-.566-1.381-1.312-1.381H4.188c-.746 0-1.352.625-1.352 1.381v8.156c0 .756.606 1.381 1.352 1.381h11.562c.746 0 1.312-.625 1.312-1.381v-1.76l4.02 3.125a.862.862 0 0 0 1.393-.683V6.368a.862.862 0 0 0-1.392-.683l-4.02 3.126v5.381z"
        fill="#2D8CFF"
      />
    </svg>
  ),
  quickbooks: (
    <svg className="h-10 w-10" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="11" fill="#2CA01C" />
      <circle cx="12" cy="12" r="4" fill="#fff" />
    </svg>
  ),
};

type Integration = {
  id: string;
  name: string;
  svg: React.ReactNode;
  description: string;
  implemented: boolean;
  colorClass: string;
};

// --- COMPREHENSIVE INTEGRATIONS LIST ---
const INTEGRATIONS: Integration[] = [
  {
    id: "google",
    name: "Google Workspace",
    svg: ICONS.google,
    description:
      "Scan user accounts, emails, and software licenses automatically.",
    implemented: true,
    colorClass: "bg-blue-50",
  },
  {
    id: "slack",
    name: "Slack",
    svg: ICONS.slack,
    description:
      "Send automated savings alerts and reports directly to team channels.",
    implemented: true,
    colorClass: "bg-rose-50",
  },
  {
    id: "microsoft",
    name: "Microsoft Entra",
    svg: ICONS.microsoft,
    description:
      "Sync Active Directory to monitor enterprise application usage.",
    implemented: false,
    colorClass: "bg-blue-50",
  },
  {
    id: "okta",
    name: "Okta",
    svg: ICONS.okta,
    description:
      "Centralized identity management for tracking login frequencies.",
    implemented: false,
    colorClass: "bg-sky-50",
  },
  {
    id: "stripe",
    name: "Stripe Issuing",
    svg: ICONS.stripe,
    description:
      "Track corporate card swipes to catch unapproved SaaS purchases.",
    implemented: false,
    colorClass: "bg-indigo-50",
  },
  {
    id: "quickbooks",
    name: "QuickBooks",
    svg: ICONS.quickbooks,
    description: "Sync invoices and vendor payments to verify actual spend.",
    implemented: false,
    colorClass: "bg-green-50",
  },
  {
    id: "aws",
    name: "AWS",
    svg: ICONS.aws,
    description:
      "Monitor cloud infrastructure costs and flag unused instances.",
    implemented: false,
    colorClass: "bg-orange-50",
  },
  {
    id: "zoom",
    name: "Zoom",
    svg: ICONS.zoom,
    description:
      "Identify inactive host accounts to downgrade unused licenses.",
    implemented: false,
    colorClass: "bg-blue-50",
  },
  {
    id: "notion",
    name: "Notion",
    svg: ICONS.notion,
    description:
      "Import your existing SaaS wikis, contracts, and vendor tables.",
    implemented: false,
    colorClass: "bg-zinc-100",
  },
];

export default function IntegrationsPage() {
  const [activeConnections, setActiveConnections] = useState<
    Record<string, boolean>
  >({ google: true });
  const [selectedApp, setSelectedApp] = useState<Integration | null>(null);

  const toggleConnection = (app: Integration) => {
    if (!app.implemented) {
      toast.info(
        `Waitlist active: We will notify you when ${app.name} is ready!`,
        { icon: "⏳" },
      );
      setSelectedApp(null);
      return;
    }

    const newState = !activeConnections[app.id];
    setActiveConnections((prev) => ({ ...prev, [app.id]: newState }));
    toast.success(
      newState ? `Connected to ${app.name}` : `Disconnected from ${app.name}`,
    );
    setSelectedApp(null);
  };

  return (
    <div className="max-w-[1200px] mx-auto flex flex-col gap-10">
      {/* Header */}
      <div className="space-y-2">
        <h1
          className="text-4xl font-extrabold tracking-tight text-[var(--on-surface)]"
          style={{ fontFamily: "var(--font-headline)" }}
        >
          Integrations Hub
        </h1>
        <p className="text-[var(--on-surface-variant)] text-lg font-medium">
          Connect your identity, finance, and cloud stack to unlock real-time
          financial intelligence.
        </p>
      </div>

      {/* Main Grid Container */}
      <div className="ios-card p-12 bg-[var(--surface-container-lowest)]">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-10 justify-items-center">
          {INTEGRATIONS.map((app) => {
            const isConnected = activeConnections[app.id];
            return (
              <div
                key={app.id}
                className="flex flex-col items-center gap-4 group text-center w-full max-w-[120px]"
              >
                <button
                  onClick={() => setSelectedApp(app)}
                  className={`w-24 h-24 rounded-[2rem] flex items-center justify-center transition-all duration-500 hover:scale-105 active:scale-95 relative border ${
                    isConnected
                      ? "bg-white shadow-[0_20px_40px_-10px_rgba(0,0,0,0.12)] border-[var(--primary)]/20"
                      : "bg-[var(--surface-container-low)] border-transparent grayscale hover:grayscale-0"
                  }`}
                >
                  {app.svg}
                  {isConnected && (
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-emerald-500 border-4 border-white rounded-full flex items-center justify-center shadow-sm">
                      <CheckCircle2 className="h-3 w-3 text-white" />
                    </div>
                  )}
                </button>
                <span className="text-xs font-black uppercase tracking-widest text-[var(--on-surface)] leading-tight">
                  {app.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Popover Logic */}
      {selectedApp && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-zinc-900/40 backdrop-blur-md animate-in fade-in duration-300 px-4">
          <div className="ios-card w-full max-w-md bg-white shadow-2xl overflow-hidden animate-in zoom-in-95">
            <div className="p-8 relative">
              <button
                onClick={() => setSelectedApp(null)}
                className="absolute top-6 right-6 text-[var(--on-surface-variant)] hover:text-rose-500 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>

              <div
                className={`w-20 h-20 rounded-3xl flex items-center justify-center mb-6 shadow-sm ${selectedApp.colorClass}`}
              >
                {selectedApp.svg}
              </div>

              <h3
                className="text-3xl font-extrabold text-[var(--on-surface)]"
                style={{ fontFamily: "var(--font-headline)" }}
              >
                {selectedApp.name}
              </h3>
              <p className="text-[var(--on-surface-variant)] mt-2 font-medium leading-relaxed">
                {selectedApp.description}
              </p>
            </div>

            <div className="p-8 bg-[var(--surface-container-low)]/50 border-t border-[rgba(172,173,177,0.15)]">
              {activeConnections[selectedApp.id] ? (
                <div className="space-y-6">
                  <div className="flex gap-3 bg-emerald-50 p-4 rounded-2xl border border-emerald-100">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5" />
                    <p className="text-sm font-bold text-emerald-900">
                      Successfully connected to {selectedApp.name}. Real-time
                      sync is active.
                    </p>
                  </div>
                  <button
                    onClick={() => toggleConnection(selectedApp)}
                    className="w-full py-4 rounded-2xl font-bold bg-white text-rose-600 border border-rose-100 hover:bg-rose-50 transition-all shadow-sm"
                  >
                    Disconnect Integration
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="flex gap-3 bg-white p-4 rounded-2xl border border-[rgba(172,173,177,0.1)] shadow-sm">
                    <AlertCircle className="h-5 w-5 text-[var(--primary)] mt-0.5" />
                    <p className="text-sm font-bold text-[var(--on-surface)]">
                      Grant permissions to allow SpendSight to securely sync
                      your {selectedApp.name} data.
                    </p>
                  </div>
                  <button
                    onClick={() => toggleConnection(selectedApp)}
                    className="w-full py-4 rounded-2xl font-bold primary-gradient-btn shadow-md"
                  >
                    Add Connection
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
