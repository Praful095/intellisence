"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  AlertTriangle,
  Lightbulb,
  ArrowRight,
  Zap,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";

type App = {
  app_name: string;
  category: string;
  monthly_cost: number;
  seats: number;
};

// 🚀 NAYA: Ek alag component banaya taaki har card apna 'Expand/Collapse' state khud manage kar sake
function InsightCard({ category, group }: { category: string; group: App[] }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const sortedGroup = [...group].sort(
    (a, b) => a.monthly_cost - b.monthly_cost,
  );
  const appToKeep = sortedGroup[0];
  const appsToCancel = sortedGroup.slice(1);
  const savings = appsToCancel.reduce(
    (sum, app) => sum + app.monthly_cost * (app.seats || 1),
    0,
  );

  return (
    <Card className="border-rose-100 bg-white shadow-sm hover:shadow-md transition-all relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-r from-rose-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

      <CardHeader className="pb-2 relative z-10">
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-2 text-rose-600 bg-rose-50 px-2.5 py-1 rounded-full w-fit">
            <AlertTriangle className="h-4 w-4" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              Overlap: {category}
            </span>
          </div>
          <div className="text-right">
            <span className="text-sm text-zinc-500">Potential Savings</span>
            <p className="text-xl font-bold text-rose-600">${savings}/mo</p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="relative z-10">
        <CardTitle className="text-lg mb-2 text-zinc-800">
          Consolidate your {category.toLowerCase()} tools
        </CardTitle>
        <p className="text-sm text-zinc-600 mb-4 leading-relaxed">
          You are paying for{" "}
          <span className="font-semibold">
            {group.map((g) => g.app_name).join(", ")}
          </span>
          . Standardizing on{" "}
          <span className="font-semibold text-zinc-900">
            {appToKeep.app_name}
          </span>{" "}
          could eliminate redundant licenses.
        </p>

        {/* ACTION BUTTON Jisme ab Logic hai */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-sm font-medium text-rose-600 flex items-center hover:text-rose-700 transition-colors"
        >
          {isExpanded ? "Hide Action Plan" : "Review Action Plan"}
          {isExpanded ? (
            <ChevronUp className="h-4 w-4 ml-1" />
          ) : (
            <ChevronDown className="h-4 w-4 ml-1" />
          )}
        </button>

        {/* 🚀 EXPANDED VIEW: 3-Step Execution Plan */}
        {isExpanded && (
          <div className="mt-5 pt-5 border-t border-rose-100 animate-in fade-in slide-in-from-top-2 duration-300">
            <h4 className="text-sm font-semibold text-zinc-900 mb-3">
              Execution Steps:
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-zinc-600">
                <CheckCircle2 className="h-4 w-4 text-zinc-400 mt-0.5 shrink-0" />
                <span>
                  Export existing data and user lists from{" "}
                  <b>{appsToCancel.map((a) => a.app_name).join(", ")}</b>.
                </span>
              </li>
              <li className="flex items-start gap-2 text-sm text-zinc-600">
                <CheckCircle2 className="h-4 w-4 text-zinc-400 mt-0.5 shrink-0" />
                <span>
                  Migrate workflows and onboard team to{" "}
                  <b>{appToKeep.app_name}</b>.
                </span>
              </li>
              <li className="flex items-start gap-2 text-sm text-zinc-600">
                <CheckCircle2 className="h-4 w-4 text-rose-500 mt-0.5 shrink-0" />
                <span>
                  Cancel {appsToCancel.map((a) => a.app_name).join(", ")}{" "}
                  subscriptions to save ${savings}/mo.
                </span>
              </li>
            </ul>

            <div className="mt-5 flex gap-3">
              <Button className="w-full bg-rose-600 hover:bg-rose-700 text-white shadow-sm shadow-rose-200">
                Cancel Subscriptions Now
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// MAIN COMPONENT
export function AIInsightsPanel({ apps }: { apps: App[] }) {
  const categoryMap = apps.reduce(
    (acc, app) => {
      if (!app.category || app.category === "Uncategorized") return acc;
      if (!acc[app.category]) acc[app.category] = [];
      acc[app.category].push(app);
      return acc;
    },
    {} as Record<string, App[]>,
  );

  const overlaps = Object.entries(categoryMap).filter(
    ([_, group]) => group.length > 1,
  );

  if (overlaps.length === 0) {
    return (
      <Card className="border-emerald-200/60 bg-emerald-50/30 shadow-sm mt-6">
        <CardContent className="flex items-center gap-4 p-6">
          <div className="h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center">
            <Lightbulb className="h-5 w-5 text-emerald-600" />
          </div>
          <div>
            <h3 className="font-semibold text-emerald-900">
              Your stack is perfectly optimized!
            </h3>
            <p className="text-sm text-emerald-700/80">
              Intellisence AI found no overlapping tools or wasted spend.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="mt-8 space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Zap className="h-5 w-5 text-rose-600" />
        <h2 className="text-xl font-bold text-zinc-900">
          AI Optimization Insights
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {overlaps.map(([category, group], index) => (
          <InsightCard key={index} category={category} group={group} />
        ))}
      </div>
    </div>
  );
}
