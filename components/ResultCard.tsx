import { Card } from "@/components/ui/card";

export default function ResultCard({ dockerfile, imageTag }: any) {
  return (
    <Card className="mt-8 p-6 bg-black/40 border border-white/10 rounded-xl shadow-inner">
      <h4 className="text-lg font-semibold mb-3 text-cyan-300">Generated Dockerfile:</h4>
      <pre className="p-4 rounded-md bg-slate-900/60 border border-white/10 overflow-x-auto text-sm text-green-300 font-mono">
        {dockerfile}
      </pre>
      <p className="mt-3 text-sm text-gray-300">
        ✅ Docker Image Built: <span className="text-indigo-400">{imageTag}</span>
      </p>
    </Card>
  );
}
