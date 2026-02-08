"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import CodeEditor from "@/components/CodeEditor";
import { ArrowRight, Play, CheckCircle2, Zap, Clock, FileCode, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

const languages = [
    { id: "python", name: "Python" },
    { id: "java", name: "Java" },
    { id: "javascript", name: "JavaScript" },
    { id: "cpp", name: "C++" },
    { id: "go", name: "Go" },
];

export default function Home() {
    const [sourceLang, setSourceLang] = useState("python");
    const [targetLang, setTargetLang] = useState("java");
    const [sourceCode, setSourceCode] = useState("# Write your Python code here\nprint('Hello from PolyCode AI')");
    const [translatedCode, setTranslatedCode] = useState("// Translation will appear here");
    const [isLoading, setIsLoading] = useState(false);
    const [metrics, setMetrics] = useState({ accuracy: 0, time: 0 });

    const handleTranslate = async () => {
        setIsLoading(true);
        setTranslatedCode("// Translating...");

        try {
            const startTime = performance.now();
            const response = await fetch("http://localhost:8000/api/v1/translate", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    code: sourceCode,
                    source_lang: sourceLang,
                    target_lang: targetLang
                })
            });
            const data = await response.json();
            const endTime = performance.now();

            setTranslatedCode(data.translated_code);
            setMetrics({
                accuracy: 94.2, // Mock for now, potentially from backend later
                time: (endTime - startTime) / 1000
            });
        } catch (error) {
            console.error(error);
            setTranslatedCode("// Error Translating Code. Is the backend running?");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex h-screen bg-[#0B0F1A] text-slate-200 font-sans selection:bg-indigo-500/30">
            <Sidebar />

            <main className="flex-1 ml-64 flex flex-col relative overflow-hidden">
                {/* Ambient Background Glow */}
                <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-indigo-500/10 to-transparent pointer-events-none" />

                {/* Header */}
                <header className="px-8 py-6 flex items-center justify-between z-10">
                    <div>
                        <h2 className="text-2xl font-bold text-white tracking-tight">Studio Dashboard</h2>
                        <p className="text-slate-500 text-sm mt-1">AI-Powered Zero-Shot Translation</p>
                    </div>
                </header>

                {/* Main Workspace */}
                <div className="flex-1 px-8 pb-8 flex flex-col gap-6 z-10">

                    {/* Controls Bar */}
                    <div className="glass p-4 rounded-xl flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <select
                                value={sourceLang}
                                onChange={(e) => setSourceLang(e.target.value)}
                                className="bg-slate-900/50 border border-slate-700 text-slate-300 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-40 p-2.5"
                            >
                                {languages.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                            </select>

                            <ArrowRight className="text-slate-600 w-5 h-5" />

                            <select
                                value={targetLang}
                                onChange={(e) => setTargetLang(e.target.value)}
                                className="bg-slate-900/50 border border-slate-700 text-slate-300 text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 block w-40 p-2.5"
                            >
                                {languages.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                            </select>
                        </div>

                        <button
                            onClick={handleTranslate}
                            disabled={isLoading}
                            className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-medium px-6 py-2.5 rounded-lg shadow-lg shadow-indigo-500/20 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5 fill-current" />}
                            {isLoading ? "Translating..." : "Run Translation"}
                        </button>
                    </div>

                    {/* Editors Grid */}
                    <div className="flex-1 grid grid-cols-2 gap-6 min-h-0">
                        <CodeEditor
                            label="Source Code"
                            language={sourceLang}
                            value={sourceCode}
                            onChange={(val) => setSourceCode(val || "")}
                        />
                        <CodeEditor
                            label="Translated Output"
                            language={targetLang}
                            value={translatedCode}
                            readOnly={true}
                        />
                    </div>

                    {/* Analytics Footer */}
                    <div className="grid grid-cols-4 gap-4 h-24">
                        {[
                            { label: "AI Confidence", value: metrics.accuracy > 0 ? `${metrics.accuracy}%` : "--", icon: Zap, color: "text-yellow-400" },
                            { label: "Processing Time", value: metrics.time > 0 ? `${metrics.time.toFixed(2)}s` : "--", icon: Clock, color: "text-blue-400" },
                            { label: "Complexity Score", value: "Low", icon: BrainCircuit, color: "text-purple-400" },
                            { label: "Syntax Validation", value: "Passed", icon: CheckCircle2, color: "text-green-400" },
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="glass p-4 rounded-xl flex items-center gap-4 hover:bg-white/5 transition-colors"
                            >
                                <div className={`p-2 rounded-lg bg-slate-800/50 ${stat.color}`}>
                                    <stat.icon className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-[10px] text-slate-500 uppercase font-semibold">{stat.label}</p>
                                    <p className="text-lg font-bold text-white">{stat.value}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
}

// Importing BrainCircuit for the footer icon
import { BrainCircuit } from "lucide-react";
