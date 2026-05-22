"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sparkles, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

export function AIOptimizerButton() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const router = useRouter();

  const handleRunAI = async () => {
    setIsAnalyzing(true);
    try {
      const response = await fetch("/api/ai/analyze", {
        method: "POST",
      });
      
      const data = await response.json();
      
      if (response.ok) {
        alert(`✨ Magic Complete! AI analyzed ${data.analyzed_count} apps and updated the prices.`);
        router.refresh(); // Page ko refresh karega taaki nayi prices screen par dikhein
      } else {
        alert("Error: " + data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Failed to connect to AI.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <Button 
      onClick={handleRunAI} 
      disabled={isAnalyzing}
      className="bg-rose-600 hover:bg-rose-700 text-white shadow-md shadow-rose-200 transition-all"
    >
      {isAnalyzing ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          AI is Analyzing...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Run AI Optimizer
        </>
      )}
    </Button>
  );
}