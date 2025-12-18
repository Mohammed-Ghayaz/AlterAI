"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const res = await signIn("credentials", {
            redirect: false,
            email,
            password,
        });

        if (res?.ok) {
            // In a real app, we might redirect to role-specific dashboard.
            // For now, root.
            router.push("/");
        } else {
            alert("Login failed");
        }
        setLoading(false);
    };

    return (
        <div className="relative flex h-screen w-full items-center justify-center overflow-hidden">
            {/* Background Animated Elements */}
            <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary opacity-20 blur-[120px] rounded-full animate-float"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-secondary opacity-10 blur-[120px] rounded-full animate-float" style={{ animationDelay: "2s" }}></div>

            <div className="glass-panel w-full max-w-md p-8 rounded-2xl shadow-2xl z-10 mx-4">
                <div className="text-center mb-8">
                    <div className="inline-block p-3 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 mb-4 border border-white/10">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-secondary shadow-[0_0_15px_rgba(99,102,241,0.5)]"></div>
                    </div>
                    <h2 className="text-4xl font-bold tracking-tight text-white mb-2">
                        AlterAI <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Campus</span>
                    </h2>
                    <p className="text-gray-400">Enter the future of academic assessment</p>
                </div>

                <form className="space-y-6" onSubmit={handleLogin}>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1.5 ml-1">Email</label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
                                placeholder="name@university.edu"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1.5 ml-1">Password</label>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                required
                                className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full glass-button group relative flex items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold text-white shadow-lg bg-gradient-to-r from-primary to-indigo-600 hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? <Loader2 size={18} className="animate-spin" /> : "Sign In"}
                        {!loading && <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />}
                    </button>
                </form>

                <div className="mt-8 pt-6 border-t border-white/5">
                    <p className="text-xs text-center text-gray-500 mb-4 uppercase tracking-wider font-bold">Demo Access</p>
                    <div className="grid grid-cols-3 gap-2 text-center text-xs">
                        <button
                            onClick={() => { setEmail("admin@alterai.com"); setPassword("123"); }}
                            className="p-2 rounded bg-white/5 hover:bg-white/10 transition-colors text-gray-400 hover:text-white"
                        >
                            Admin
                        </button>
                        <button
                            onClick={() => { setEmail("faculty@alterai.com"); setPassword("123"); }}
                            className="p-2 rounded bg-white/5 hover:bg-white/10 transition-colors text-gray-400 hover:text-white"
                        >
                            Faculty
                        </button>
                        <button
                            onClick={() => { setEmail("student@alterai.com"); setPassword("123"); }}
                            className="p-2 rounded bg-white/5 hover:bg-white/10 transition-colors text-gray-400 hover:text-white"
                        >
                            Student
                        </button>
                    </div>
                </div>

                <div className="mt-6 text-center text-sm">
                    <p className="text-gray-500">
                        Don't have an account?{" "}
                        <Link href="/signup" className="text-primary hover:text-white transition-colors font-medium">
                            Sign Up
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
