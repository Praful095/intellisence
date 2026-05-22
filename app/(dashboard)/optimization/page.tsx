import { createClient } from "@/lib/supabase/server";
import { Zap, Sparkles } from "lucide-react";
import { AIInsightsPanel } from "@/components/ui/ai-insights-panel";

export default async function OptimizationPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // 1. Fetch data to feed the AI Insights Panel
  const { data: subscriptions } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("user_id", user?.id);

  return (
    <div className="flex flex-col gap-8 max-w-5xl mx-auto">
      {/* Premium Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--primary-container)]/20 text-[var(--primary)] text-xs font-bold uppercase tracking-widest">
          <Sparkles className="h-4 w-4" /> AI Powered
        </div>
        <h1
          className="text-4xl font-extrabold tracking-tight text-[var(--on-surface)]"
          style={{ fontFamily: "var(--font-headline), sans-serif" }}
        >
          Optimization Hub
        </h1>
        <p className="text-[var(--on-surface-variant)] text-lg font-medium">
          Intellisence has analyzed your tech stack. Review your personalized
          recommendations to reduce burn rate.
        </p>
      </div>

      {/* AI Panel Component */}
      {subscriptions && subscriptions.length > 0 ? (
        <AIInsightsPanel apps={subscriptions as any} />
      ) : (
        <div className="ios-card p-12 text-center flex flex-col items-center justify-center min-h-[300px]">
          <div className="w-16 h-16 rounded-2xl bg-[var(--surface-container-high)] flex items-center justify-center mb-6">
            <Zap className="h-8 w-8 text-[var(--on-surface-variant)]" />
          </div>
          <h3
            className="text-xl font-bold text-[var(--on-surface)] mb-2"
            style={{ fontFamily: "var(--font-headline), sans-serif" }}
          >
            No Data to Analyze
          </h3>
          <p className="text-[var(--on-surface-variant)] max-w-sm">
            Add some software subscriptions to your inventory, and our AI will
            automatically find ways to save money.
          </p>
        </div>
      )}
    </div>
  );
}
