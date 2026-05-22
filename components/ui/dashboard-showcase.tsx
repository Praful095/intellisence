"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  LayoutDashboard,
  Search,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tab";
import { BorderBeam } from "@/components/ui/border-beam";
import { TracingBeam } from "@/components/ui/tracing-beam";

export function DashboardShowcase() {
  return (
    <div className="w-full bg-white selection:bg-rose-100 selection:text-rose-900 overflow-hidden pt-24 pb-32">
      <TracingBeam className="px-4 md:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Top Hero Section */}
          <div className="flex flex-col items-center text-center mb-20 pt-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-50 border border-rose-100 text-sm font-medium text-rose-600 mb-8"
            >
              <Sparkles className="h-4 w-4" />
              <span>Intellisence AI is now live</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-zinc-900 leading-[1.1]"
            >
              Stop paying for software <br className="hidden md:block" />
              <span className="text-rose-600">nobody is using.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-zinc-500 mb-10 max-w-2xl leading-relaxed"
            >
              Connect your Google Workspace in seconds. Intellisence
              automatically discovers shadow IT, analyzes overlapping tools, and
              cuts your monthly SaaS burn rate.
            </motion.p>

            {/* Email Capture Input */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex w-full max-w-md items-center space-x-2"
            >
              <Input
                type="email"
                placeholder="Enter your work email"
                className="h-12 bg-zinc-50 border-zinc-200 focus-visible:ring-rose-600 rounded-xl"
              />
              <Button
                type="submit"
                className="h-12 px-6 bg-rose-600 hover:bg-rose-700 text-white rounded-xl shadow-lg shadow-rose-200 transition-all"
              >
                Start Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </motion.div>
          </div>

          {/* Premium Dashboard Mockup with Tabs & BorderBeam */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="mt-16 relative"
          >
            <Card className="relative overflow-hidden border-zinc-200/60 bg-white shadow-2xl shadow-zinc-200/50 rounded-2xl p-2 md:p-4">
              {/* Magic UI Border Beam - Adjusted to Cherry Red */}
              <BorderBeam
                size={300}
                duration={12}
                delay={9}
                colorFrom="#e11d48"
                colorTo="#f43f5e"
                borderWidth={2}
              />

              <Tabs defaultValue="dashboard" className="w-full">
                <div className="flex justify-center w-full mb-6 mt-4">
                  <TabsList className="bg-zinc-100 p-1 rounded-xl">
                    <TabsTrigger
                      value="dashboard"
                      className="rounded-lg data-[state=active]:text-rose-600 data-[state=active]:shadow-sm"
                    >
                      <LayoutDashboard className="w-4 h-4 mr-2" />
                      Inventory
                    </TabsTrigger>
                    <TabsTrigger
                      value="discover"
                      className="rounded-lg data-[state=active]:text-rose-600 data-[state=active]:shadow-sm"
                    >
                      <Search className="w-4 h-4 mr-2" />
                      Shadow IT
                    </TabsTrigger>
                    <TabsTrigger
                      value="optimize"
                      className="rounded-lg data-[state=active]:text-rose-600 data-[state=active]:shadow-sm"
                    >
                      <Zap className="w-4 h-4 mr-2" />
                      AI Insights
                    </TabsTrigger>
                  </TabsList>
                </div>

                <CardContent className="p-0">
                  <TabsContent value="dashboard" className="mt-0 outline-none">
                    <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-zinc-100 bg-zinc-50">
                      <img
                        src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop"
                        alt="Intellisence Dashboard"
                        className="object-cover w-full h-full opacity-90"
                      />
                    </div>
                  </TabsContent>
                  <TabsContent value="discover" className="mt-0 outline-none">
                    <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-zinc-100 bg-zinc-50">
                      <img
                        src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop"
                        alt="Discovery Metrics"
                        className="object-cover w-full h-full opacity-90 filter hue-rotate-15"
                      />
                    </div>
                  </TabsContent>
                  <TabsContent value="optimize" className="mt-0 outline-none">
                    <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-zinc-100 bg-zinc-50 flex items-center justify-center bg-zinc-900">
                      {/* Abstract AI Representation */}
                      <img
                        src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2065&auto=format&fit=crop"
                        alt="AI Optimization"
                        className="object-cover w-full h-full opacity-70"
                      />
                      <div className="absolute inset-0 bg-rose-600/10 mix-blend-overlay"></div>
                    </div>
                  </TabsContent>
                </CardContent>
              </Tabs>
            </Card>
          </motion.div>
        </div>
      </TracingBeam>
    </div>
  );
}
