"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Cloud,
  Database,
  Github,
  Figma,
  Slack,
  Trello,
  Twitch,
  Twitter,
  Chrome,
  Gitlab,
  Framer,
  Box,
  Layers,
  Cpu,
  Globe,
  Mail,
  MessageSquare,
  Shield,
} from "lucide-react";

// Using Lucide Icons instead of external images to avoid next.config.js domain errors
const integrationIcons = [
  { icon: Cloud, color: "text-blue-500" },
  { icon: Database, color: "text-emerald-500" },
  { icon: Github, color: "text-zinc-800" },
  { icon: Figma, color: "text-pink-500" },
  { icon: Slack, color: "text-rose-500" },
  { icon: Trello, color: "text-blue-400" },
  { icon: Twitch, color: "text-purple-500" },
  { icon: Twitter, color: "text-sky-500" },
  { icon: Chrome, color: "text-green-500" },
  { icon: Gitlab, color: "text-orange-500" },
  { icon: Framer, color: "text-zinc-900" },
  { icon: Box, color: "text-indigo-500" },
  { icon: Layers, color: "text-violet-500" },
  { icon: Cpu, color: "text-cyan-500" },
  { icon: Globe, color: "text-teal-500" },
  { icon: Mail, color: "text-red-500" },
  { icon: MessageSquare, color: "text-blue-600" },
  { icon: Shield, color: "text-emerald-600" },
];

export default function IntegrationsSection() {
  return (
    <section className="max-w-5xl mx-auto my-32 px-6 grid md:grid-cols-2 gap-16 items-center ios-card p-12 bg-white relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-[var(--primary)]/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* Left Side (Adapted for SpendSight) */}
      <div className="relative z-10">
        <p className="uppercase text-xs tracking-widest font-bold text-[var(--primary)] mb-3">
          Seamless Connectivity
        </p>
        <h2
          className="text-5xl md:text-6xl font-extrabold mb-6 text-[var(--on-surface)] leading-[1.1]"
          style={{ fontFamily: "var(--font-headline), sans-serif" }}
        >
          Supercharge your workflow
        </h2>
        <p className="text-[var(--on-surface-variant)] text-lg mb-8 font-medium leading-relaxed">
          Connect SpendSight with your existing identity providers, HR systems,
          and finance tools in just one click to automate cost discovery.
        </p>
        <div className="flex flex-wrap gap-4">
          <Button
            asChild
            className="primary-gradient-btn px-6 py-6 rounded-2xl font-bold text-md border-none shadow-md hover:shadow-lg transition-all"
          >
            <Link href="/integrations">Explore Integrations</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="border border-[rgba(172,173,177,0.2)] bg-[var(--surface-container-lowest)] text-[var(--on-surface)] hover:bg-[var(--surface-container-low)] px-6 py-6 rounded-2xl font-bold text-md shadow-sm"
          >
            <Link href="#docs">View Documentation →</Link>
          </Button>
        </div>
      </div>

      {/* Right Side (Icon Grid) */}
      <div className="grid grid-cols-4 sm:grid-cols-6 gap-4 relative z-10">
        {integrationIcons.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="relative w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center bg-[var(--surface-container-lowest)] shadow-sm border border-[rgba(172,173,177,0.15)] hover:scale-110 transition-transform duration-300 group"
              style={{
                // Keeping the requested Hexagon/Octagon aesthetic but softening it
                clipPath:
                  "polygon(25% 0%, 75% 0%, 100% 25%, 100% 75%, 75% 100%, 25% 100%, 0% 75%, 0% 25%)",
              }}
            >
              <Icon
                className={`w-6 h-6 sm:w-8 sm:h-8 ${item.color} group-hover:scale-110 transition-transform`}
                strokeWidth={1.5}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
