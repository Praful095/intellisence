import Link from "next/link";
import {
  LayoutDashboard,
  List,
  Users,
  Zap,
  Settings,
  Search,
  Bell,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full flex-col bg-zinc-50/50 md:flex-row">
      {/* Sidebar */}
      <aside className="hidden w-64 flex-col border-r bg-white md:flex">
        <div className="flex h-14 items-center border-b px-6 lg:h-[60px]">
          <Link
            href="/"
            className="flex items-center gap-2 font-bold tracking-tight"
          >
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-zinc-900 text-white">
              <span className="text-xs">S</span>
            </div>
            <span>SpendSight</span>
          </Link>
        </div>
        <nav className="flex-1 overflow-auto py-4">
          <ul className="grid gap-1 px-4 text-sm font-medium">
            <li>
              <Link
                href="/"
                className="flex items-center gap-3 rounded-lg bg-zinc-100 px-3 py-2 text-zinc-900 transition-all hover:text-zinc-900"
              >
                <LayoutDashboard className="h-4 w-4" />
                Overview
              </Link>
            </li>
            <li>
              <Link
                href="/inventory"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-zinc-500 transition-all hover:bg-zinc-100 hover:text-zinc-900"
              >
                <List className="h-4 w-4" />
                SaaS Inventory
              </Link>
            </li>
            <li>
              <Link
                href="/licenses"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-zinc-500 transition-all hover:bg-zinc-100 hover:text-zinc-900"
              >
                <Users className="h-4 w-4" />
                Licenses & Users
              </Link>
            </li>
            <li>
              <Link
                href="/optimization"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-zinc-500 transition-all hover:bg-zinc-100 hover:text-zinc-900"
              >
                <Zap className="h-4 w-4" />
                Optimization Hub
              </Link>
            </li>
          </ul>
        </nav>
        <div className="border-t p-4">
          <Link
            href="/settings"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-zinc-500 transition-all hover:bg-zinc-100 hover:text-zinc-900"
          >
            <Settings className="h-4 w-4" />
            Settings
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex flex-1 flex-col">
        {/* Top Header */}
        <header className="flex h-14 items-center gap-4 border-b bg-white px-6 lg:h-[60px]">
          <div className="w-full flex-1">
            <form>
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-zinc-500" />
                <Input
                  type="search"
                  placeholder="Search apps, users, or transactions..."
                  className="w-full appearance-none bg-white pl-8 shadow-none md:w-2/3 lg:w-1/3"
                />
              </div>
            </form>
          </div>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 rounded-full"
          >
            <Bell className="h-4 w-4" />
            <span className="sr-only">Toggle notifications</span>
          </Button>
          <div className="h-8 w-8 rounded-full bg-zinc-900" />{" "}
          {/* Placeholder for User Avatar */}
        </header>

        {/* Page Content */}
        <div className="flex-1 p-6">{children}</div>
      </main>
    </div>
  );
}
