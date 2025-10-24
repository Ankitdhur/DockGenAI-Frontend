"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ResultCard from "./ResultCard";
import { Loader2 } from "lucide-react";
import { Toaster, toast } from "sonner";
import { Card } from "@/components/ui/card";

export default function DockGenForm() {
  const [repoUrl, setRepoUrl] = useState("");
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleGenerate = async () => {
    if (!repoUrl || !token) {
      toast.error("Please fill in all fields");
      return;
    }

    setLoading(true);
    toast("Generating Dockerfile...");
    try {
      const res = await fetch("http://localhost:5000/api/dockgen/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ repoUrl, token }),
      });
      const data = await res.json();

      if (data.error) toast.error(data.error);
      else {
        toast.success("Dockerfile generated successfully!");
        setResult(data);
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="demo" className="flex justify-center mt-16">
      <Card className="max-w-3xl w-full mx-6 p-8 rounded-2xl backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl">
        <h3 className="text-2xl font-semibold mb-6 text-center bg-gradient-to-r from-indigo-400 to-cyan-300 bg-clip-text text-transparent">
          Enter Repository Details
        </h3>

        <div className="space-y-4">
          <Input
            placeholder="GitHub Repository URL"
            value={repoUrl}
            onChange={(e) => setRepoUrl(e.target.value)}
            className="bg-white/5 border-white/10 text-white placeholder:text-gray-400"
          />
          <Input
            type="password"
            placeholder="GitHub Personal Access Token"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            className="bg-white/5 border-white/10 text-white placeholder:text-gray-400"
          />
          <Button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full mt-2 bg-gradient-to-r from-indigo-500 via-cyan-500 to-pink-500 hover:opacity-90 transition-all shadow-lg shadow-indigo-500/30"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Generating...
              </>
            ) : (
              "Generate & Build Image"
            )}
          </Button>
        </div>

        {result && (
          <ResultCard
            dockerfile={result.dockerfile}
            imageTag={result.imageTag}
          />
        )}

        <Toaster position="bottom-center" richColors />
      </Card>
    </section>
  );
}
