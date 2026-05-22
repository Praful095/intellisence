"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { TextRotate } from "@/components/ui/text-rotate";
import { LayoutGroup, motion } from "motion/react";
import { DashboardShowcase } from "@/components/ui/dashboard-showcase";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--on-surface)] selection:bg-[var(--primary-container)] selection:text-[var(--on-primary)] relative">
      {/* iOS Style Floating Navbar */}
      <header className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl z-50 transition-all duration-300">
        <div className="flex items-center justify-between px-6 py-3 rounded-full border border-[rgba(172,173,177,0.15)] bg-[var(--surface-container-lowest)]/80 backdrop-blur-xl shadow-sm">
          {/* Logo */}
          <Link
            href="/"
            className="text-2xl font-extrabold tracking-tight"
            style={{ fontFamily: "var(--font-headline), sans-serif" }}
          >
            Intelli<span className="text-[var(--primary)]">sence</span>
          </Link>

          <nav className="hidden md:flex gap-8 text-sm font-medium text-[var(--on-surface-variant)]">
            <Link
              href="#features"
              className="hover:text-[var(--primary)] transition-colors"
            >
              Platform
            </Link>
            <Link
              href="#how-it-works"
              className="hover:text-[var(--primary)] transition-colors"
            >
              Solutions
            </Link>
            <Link
              href="#pricing"
              className="hover:text-[var(--primary)] transition-colors"
            >
              Pricing
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/inventory"
              className="hidden sm:block text-sm font-medium text-[var(--on-surface-variant)] hover:text-[var(--on-surface)] transition-colors"
            >
              Log in
            </Link>
            <Link
              href="/inventory"
              className="text-sm font-bold primary-gradient-btn px-5 py-2.5 rounded-full"
            >
              Start Free Trial
            </Link>
          </div>
        </div>
      </header>

      {/* Main Hero Section */}
      <main className="flex flex-col items-center justify-center text-center px-4 pt-48 pb-32 max-w-5xl mx-auto min-h-[90vh]">
        {/* Top AI Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--primary-container)]/10 border border-[var(--primary-container)]/20 text-xs font-bold uppercase tracking-widest text-[var(--primary)] mb-8"
        >
          <Sparkles className="h-4 w-4" />
          <span>Powered by Generative AI</span>
        </motion.div>

        {/* Dynamic Headline with Text Rotate */}
        <h1
          className="text-3xl md:text-3xl font-extrabold tracking-tight mb-8 leading-[1.1] text-[var(--on-surface)] flex flex-col items-center"
          style={{ fontFamily: "var(--font-headline), sans-serif" }}
        >
          <span>Stop wasting money on</span>
          <LayoutGroup>
            <motion.div className="flex whitespace-pre mt-2" layout>
              <TextRotate
                texts={[
                  "unused seats.",
                  "shadow IT.",
                  "forgotten apps.",
                  "duplicate tools.",
                  "SaaS sprawl.",
                ]}
                // Applying the premium gradient and ambient shadow here
                mainClassName="text-[var(--on-primary)] px-4 sm:px-6 bg-gradient-to-r from-[var(--primary)] to-[var(--primary-container)] overflow-hidden py-1 sm:py-2 justify-center rounded-[2rem] shadow-[0_24px_48px_rgba(0,88,187,0.15)]"
                staggerFrom={"last"}
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "-120%" }}
                staggerDuration={0.025}
                splitLevelClassName="overflow-hidden pb-1 sm:pb-2"
                transition={{ type: "spring", damping: 30, stiffness: 400 }}
                rotationInterval={3000}
              />
            </motion.div>
          </LayoutGroup>
        </h1>

        {/* Killer Copywriting Sub-headline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-lg md:text-xl text-[var(--on-surface-variant)] mb-12 max-w-2xl leading-relaxed font-medium"
        >
          Intellisence automatically scans your environment to discover hidden
          applications, track actual license usage, and instantly identify ways
          to cut IT costs using AI.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center"
        >
          <Link
            href="/api/workspace/connect"
            className="flex items-center justify-center gap-2 primary-gradient-btn px-8 py-4 rounded-full font-bold text-lg w-full sm:w-auto"
          >
            Connect Workspace
            <ArrowRight className="h-5 w-5" />
          </Link>
          <Link
            href="#demo"
            className="flex items-center justify-center gap-2 bg-[var(--surface-container-lowest)] text-[var(--on-surface)] border border-[rgba(172,173,177,0.2)] px-8 py-4 rounded-full font-bold text-lg hover:bg-[var(--surface-container-low)] transition-all w-full sm:w-auto shadow-sm"
          >
            Book a Demo
          </Link>
        </motion.div>

        {/* Trust Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-sm font-bold tracking-wide uppercase text-[var(--on-surface-variant)]"
        >
          Takes 2 minutes to setup. No credit card required.
        </motion.p>
      </main>

      <DashboardShowcase />
    </div>
  );
}
