import Link from "next/link";
import {
  LayoutDashboard,
  List,
  Users,
  Zap,
  Settings,
  Search,
  Bell,
  Blocks,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ChatCopilot } from "@/components/ui/chat-copilot";

// Note: Ensure your fonts and Toaster are properly initialized in your Root layout as well.

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full flex-col bg-[var(--background)] md:flex-row text-[var(--on-surface)]">
      {/* Sidebar */}
      <aside className="hidden w-64 flex-col border-r border-[rgba(172,173,177,0.15)] bg-[var(--surface-container-lowest)] md:flex">
        <div className="flex h-14 items-center border-b border-[rgba(172,173,177,0.15)] px-6 lg:h-[80px]">
          <Link
            href="/"
            className="flex items-center gap-3 font-extrabold tracking-tight text-[var(--primary)] text-xl"
            style={{ fontFamily: "var(--font-headline), sans-serif" }}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--primary)] text-[var(--on-primary)] shadow-sm">
              <span className="text-lg">S</span>
            </div>
            <span>SpendSight</span>
          </Link>
        </div>
        <nav className="flex-1 overflow-auto py-6">
          <ul className="grid gap-2 px-4 text-sm font-medium">
            <li>
              {/* Active Link Styling (Premium Tint) */}
              <Link
                href="/"
                className="flex items-center gap-3 rounded-2xl bg-[var(--primary)]/10 px-4 py-3 text-[var(--primary)] font-bold transition-all"
              >
                <LayoutDashboard className="h-5 w-5" />
                Overview
              </Link>
            </li>
            <li>
              {/* Inactive Link Styling */}
              <Link
                href="/inventory"
                className="flex items-center gap-3 rounded-2xl px-4 py-3 text-[var(--on-surface-variant)] transition-all hover:bg-[var(--surface-container-low)] hover:text-[var(--on-surface)]"
              >
                <List className="h-5 w-5" />
                SaaS Inventory
              </Link>
            </li>
            <li>
              <Link
                href="/licenses"
                className="flex items-center gap-3 rounded-2xl px-4 py-3 text-[var(--on-surface-variant)] transition-all hover:bg-[var(--surface-container-low)] hover:text-[var(--on-surface)]"
              >
                <Users className="h-5 w-5" />
                Licenses & Users
              </Link>
            </li>

            <li>
              <Link
                href="/integrations"
                className="flex items-center gap-3 rounded-2xl px-4 py-3 text-[var(--on-surface-variant)] transition-all hover:bg-[var(--surface-container-low)] hover:text-[var(--on-surface)]"
              >
                <Blocks className="h-5 w-5" />{" "}
                {/* import { Blocks } from "lucide-react" */}
                Integrations
              </Link>
            </li>

            <li>
              <Link
                href="/optimization"
                className="flex items-center gap-3 rounded-2xl px-4 py-3 text-[var(--on-surface-variant)] transition-all hover:bg-[var(--surface-container-low)] hover:text-[var(--on-surface)]"
              >
                <Zap className="h-5 w-5" />
                Optimization Hub
              </Link>
            </li>
          </ul>
        </nav>
        <div className="border-t border-[rgba(172,173,177,0.15)] p-4">
          <Link
            href="/settings"
            className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-[var(--on-surface-variant)] transition-all hover:bg-[var(--surface-container-low)] hover:text-[var(--on-surface)]"
          >
            <Settings className="h-5 w-5" />
            Settings
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex flex-1 flex-col">
        {/* Top Header (Glassmorphism effect added) */}
        <header className="sticky top-0 z-40 flex h-14 items-center gap-4 border-b border-[rgba(172,173,177,0.15)] bg-[var(--surface-container-lowest)]/80 backdrop-blur-xl px-6 lg:h-[80px]">
          <div className="w-full flex-1">
            <form>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--on-surface-variant)]" />
                <Input
                  type="search"
                  placeholder="Search apps, users, or transactions..."
                  className="w-full appearance-none bg-[var(--surface-container-low)] border-none pl-11 py-6 rounded-2xl text-[var(--on-surface)] font-medium shadow-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/20 md:w-2/3 lg:w-1/3"
                />
              </div>
            </form>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-12 w-12 rounded-full text-[var(--on-surface-variant)] hover:bg-[var(--surface-container-low)] hover:text-[var(--on-surface)] transition-colors"
          >
            <Bell className="h-6 w-6" />
            <span className="sr-only">Toggle notifications</span>
          </Button>

          {/* User Avatar */}
          <div className="h-10 w-10 overflow-hidden rounded-full border border-[rgba(172,173,177,0.15)] bg-[var(--primary-container)]">
            <img
              src="https://api.dicebear.com/7.x/notionists/svg?seed=Alex&backgroundColor=transparent"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 p-8 max-w-[1600px] mx-auto w-full">
          {children}
        </div>
      </main>

      {/* Floating Widget */}
      <ChatCopilot />
    </div>
  );
}
