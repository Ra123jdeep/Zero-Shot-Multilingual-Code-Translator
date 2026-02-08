"use client";

import Editor, { useMonaco } from "@monaco-editor/react";
import { useEffect } from "react";

interface CodeEditorProps {
    language: string;
    value: string;
    onChange?: (value: string | undefined) => void;
    readOnly?: boolean;
    label: string;
}

const CodeEditor = ({ language, value, onChange, readOnly = false, label }: CodeEditorProps) => {
    const monaco = useMonaco();

    useEffect(() => {
        if (monaco) {
            monaco.editor.defineTheme("polycode-dark", {
                base: "vs-dark",
                inherit: true,
                rules: [],
                colors: {
                    "editor.background": "#0F172A", // Slate 900
                    "editor.lineHighlightBackground": "#1E293B",
                    "editorLineNumber.foreground": "#475569",
                },
            });
            monaco.editor.setTheme("polycode-dark");
        }
    }, [monaco]);

    return (
        <div className="flex flex-col h-full rounded-xl overflow-hidden glass border border-slate-800/50 shadow-2xl">
            {/* Editor Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-slate-900/50 border-b border-white/5 backdrop-blur-md">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{label}</span>
                <div className="flex bg-slate-800/50 rounded-lg p-1">
                    <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded text-indigo-300 bg-indigo-500/10">
                        {language}
                    </span>
                </div>
            </div>

            {/* Editor Instance */}
            <div className="flex-1 relative">
                <Editor
                    height="100%"
                    language={language.toLowerCase()}
                    value={value}
                    onChange={onChange}
                    theme="polycode-dark"
                    options={{
                        minimap: { enabled: false },
                        scrollBeyondLastLine: false,
                        fontSize: 14,
                        fontFamily: "JetBrains Mono, monospace",
                        fontLigatures: true,
                        readOnly: readOnly,
                        padding: { top: 16 },
                        smoothScrolling: true,
                        cursorBlinking: "smooth",
                        cursorSmoothCaretAnimation: "on",
                        renderLineHighlight: "line",
                    }}
                />
            </div>
        </div>
    );
};

export default CodeEditor;
