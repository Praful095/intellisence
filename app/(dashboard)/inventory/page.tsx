import { createClient } from "@/lib/supabase/server";
import { AddSubscriptionDialog } from "@/components/features/add-subscriptions-dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { AIOptimizerButton } from "@/components/ui/ai-optimizer-button";
import { DollarSign, Activity, AlertTriangle } from "lucide-react";

export default async function InventoryPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: subscriptions } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("user_id", user?.id)
    .order("monthly_cost", { ascending: false });

  const totalApps = subscriptions?.length || 0;
  const totalSpend =
    subscriptions?.reduce(
      (sum, app) => sum + (Number(app.monthly_cost) || 0),
      0,
    ) || 0;
  const potentialSavings = Math.round(totalSpend * 0.25);

  return (
    <div className="flex flex-col gap-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1
            className="text-3xl font-extrabold tracking-tight text-[var(--on-surface)]"
            style={{ fontFamily: "var(--font-headline), sans-serif" }}
          >
            SaaS Inventory
          </h1>
          <p className="text-[var(--on-surface-variant)] mt-1 font-medium">
            Manage all your discovered applications and shadow IT.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* ✨ RESTORED: Google Workspace Sync Button (Premium iOS Style) */}
          <a
            href="/api/workspace/connect"
            className="inline-flex items-center justify-center rounded-2xl text-sm font-bold transition-all border border-[rgba(172,173,177,0.2)] bg-[var(--surface-container-lowest)] hover:bg-[var(--surface-container-low)] text-[var(--on-surface)] h-12 px-5 shadow-sm"
          >
            <svg className="mr-3 h-5 w-5" viewBox="0 0 24 24">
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
            Sync Workspace
          </a>
          <AIOptimizerButton />
          <AddSubscriptionDialog />
        </div>
      </div>

      {/* Metrics Cards (Multi-Color Luminous Pastel Shades) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Total Spend (Soft Ocean Blue) */}
        <div className="ios-card p-8 flex flex-col justify-between border-none bg-gradient-to-br from-[#f0f4f8] to-[#e1e7f0] relative overflow-hidden group">
          <div className="flex justify-between items-center mb-6 text-[#334e68] relative z-10">
            <span className="text-[10px] uppercase tracking-widest font-bold">
              Monthly SaaS Spend
            </span>
            <DollarSign className="h-5 w-5" />
          </div>
          <div className="text-4xl font-extrabold text-[#102a43] relative z-10">
            ${totalSpend.toLocaleString()}
          </div>
          <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/40 rounded-full blur-2xl group-hover:scale-110 transition-transform"></div>
        </div>

        {/* Card 2: Active Apps (Soft Mint/Emerald) */}
        <div className="ios-card p-8 flex flex-col justify-between border-none bg-gradient-to-br from-[#f0fdf4] to-[#dcfce7] relative overflow-hidden group">
          <div className="flex justify-between items-center mb-6 text-[#166534] relative z-10">
            <span className="text-[10px] uppercase tracking-widest font-bold">
              Discovered Apps
            </span>
            <Activity className="h-5 w-5" />
          </div>
          <div className="text-4xl font-extrabold text-[#14532d] relative z-10">
            {totalApps}
          </div>
          <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/50 rounded-full blur-2xl group-hover:scale-110 transition-transform"></div>
        </div>

        {/* Card 3: Potential Savings (Soft Lavender/Fuchsia) */}
        <div className="ios-card p-8 flex flex-col justify-between border-none bg-gradient-to-br from-[#fdf4ff] to-[#fae8ff] relative overflow-hidden group">
          <div className="flex justify-between items-center mb-6 text-[#86198f] relative z-10">
            <span className="text-[10px] uppercase tracking-widest font-bold">
              Potential Savings
            </span>
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div className="text-4xl font-extrabold text-[#701a75] relative z-10">
            ${potentialSavings.toLocaleString()}
          </div>
          <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/50 rounded-full blur-2xl group-hover:scale-110 transition-transform"></div>
        </div>
      </div>

      {/* Live Inventory Table */}
      <div className="ios-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-[var(--surface-container-low)]/50 border-b-[rgba(172,173,177,0.15)]">
              <TableHead className="font-bold text-[var(--on-surface-variant)] text-xs uppercase tracking-widest py-5 px-6">
                Application
              </TableHead>
              <TableHead className="font-bold text-[var(--on-surface-variant)] text-xs uppercase tracking-widest py-5 px-6">
                Category
              </TableHead>
              <TableHead className="text-right font-bold text-[var(--on-surface-variant)] text-xs uppercase tracking-widest py-5 px-6">
                Seats
              </TableHead>
              <TableHead className="text-right font-bold text-[var(--on-surface-variant)] text-xs uppercase tracking-widest py-5 px-6">
                Monthly Spend
              </TableHead>
              <TableHead className="font-bold text-[var(--on-surface-variant)] text-xs uppercase tracking-widest py-5 px-6">
                Status
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-[rgba(172,173,177,0.1)]">
            {!subscriptions || subscriptions.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="h-32 text-center text-[var(--on-surface-variant)] font-medium"
                >
                  No subscriptions tracked yet. Click "Add Subscription" to get
                  started.
                </TableCell>
              </TableRow>
            ) : (
              subscriptions.map((sub) => (
                <TableRow
                  key={sub.id}
                  className="hover:bg-[var(--surface-container-low)]/30 transition-colors border-none"
                >
                  <TableCell className="font-bold text-[var(--on-surface)] py-5 px-6">
                    {sub.app_name}
                  </TableCell>
                  <TableCell className="py-5 px-6">
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-[var(--surface-container-high)] text-[var(--on-surface-variant)] text-[10px] font-bold uppercase tracking-wider">
                      {sub.category}
                    </span>
                  </TableCell>
                  <TableCell className="text-right text-[var(--on-surface-variant)] font-semibold py-5 px-6">
                    {sub.seats}
                  </TableCell>
                  <TableCell
                    className="text-right font-extrabold text-[var(--on-surface)] py-5 px-6"
                    style={{ fontFamily: "var(--font-headline), sans-serif" }}
                  >
                    ${Number(sub.monthly_cost).toFixed(2)}
                  </TableCell>
                  <TableCell className="py-5 px-6">
                    <Badge
                      className={
                        sub.status === "Active"
                          ? "bg-[var(--success-pastel)] text-[#19503a] shadow-none border-none px-3 py-1 text-xs font-bold"
                          : "bg-[var(--surface-container-high)] text-[var(--on-surface-variant)] shadow-none border-none px-3 py-1 text-xs font-bold"
                      }
                    >
                      {sub.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
