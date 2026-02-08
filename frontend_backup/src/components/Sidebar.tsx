"use client";

import { LayoutDashboard, Languages, History, BrainCircuit, Settings, Github } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Sidebar = () => {
    const pathname = usePathname();

    const navItems = [
        { icon: LayoutDashboard, label: "Studio", href: "/" },
        { icon: History, label: "History", href: "/history" },
        { icon: BrainCircuit, label: "Models", href: "/models" },
        { icon: Settings, label: "Settings", href: "/settings" },
    ];

    interface NavItem {
        icon: typeof LayoutDashboard;
        label: string;
        href: string;
    }

    return (
        <aside className="fixed left-0 top-0 h-full w-64 glass-panel border-r border-slate-800/50 flex flex-col z-50">
            {/* Logo */}
            <div className="p-6 border-b border-white/5">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                        <Languages className="text-white w-5 h-5" />
                    </div>
                    <div>
                        <h1 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">PolyCode AI</h1>
                        <p className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">Zero-Shot Studio</p>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-2">
                {navItems.map((item) => (
                    <Link
                        key={item.href}
                        href="#"
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group
                            ${pathname === item.href
                                ? "bg-white/5 text-white shadow-inner border border-white/5"
                                : "text-slate-400 hover:bg-white/5 hover:text-white"
                            }`}
                    >
                        <item.icon className={`w-5 h-5 ${pathname === item.href ? "text-indigo-400" : "text-slate-500 group-hover:text-indigo-400 transition-colors"}`} />
                        <span className="font-medium text-sm">{item.label}</span>
                    </Link>
                ))}

                <div className="mt-8 px-4">
                    <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-4">Recent Translations</p>
                    <div className="space-y-3">
                        {[{ from: 'Py', to: 'Java', time: '2m ago' }, { from: 'JS', to: 'Go', time: '1h ago' }].map((hist, i) => (
                            <div key={i} className="flex items-center justify-between text-xs p-2 rounded-lg hover:bg-white/5 cursor-pointer border border-transparent hover:border-white/5 transition-all">
                                <div className="flex items-center gap-2">
                                    <span className="font-mono text-indigo-400">{hist.from}</span>
                                    <span className="text-slate-600">→</span>
                                    <span className="font-mono text-purple-400">{hist.to}</span>
                                </div>
                                <span className="text-slate-600">{hist.time}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </nav>

            {/* User Profile / Footer */}
            <div className="p-4 border-t border-white/5">
                <div className="flex items-center gap-3 p-2 rounded-lg bg-white/5 border border-white/5">
                    <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">
                        <Github className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate">Rajdeep</p>
                        <p className="text-xs text-slate-400 truncate">Pro Plan</p>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
