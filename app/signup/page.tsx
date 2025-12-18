"use client";

import { registerUser } from "@/app/actions/auth";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2, ArrowRight, UserPlus } from "lucide-react";

export default function SignupPage() {
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData(e.currentTarget);
        const res = await registerUser(formData);

        if (res.success) {
            router.push("/login?registered=true");
        } else {
            alert(res.error || "Registration failed");
        }
        setLoading(false);
    };

    return (
        <div className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-[#030712]">
            {/* Background Animated Elements */}
            <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-secondary opacity-20 blur-[120px] rounded-full animate-float"></div>
            <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-primary opacity-10 blur-[120px] rounded-full animate-float" style={{ animationDelay: "2s" }}></div>

            <div className="glass-panel w-full max-w-md p-8 rounded-2xl shadow-2xl z-10 mx-4">
                <div className="text-center mb-8">
                    <div className="inline-block p-3 rounded-full bg-gradient-to-br from-secondary/20 to-primary/20 mb-4 border border-white/10">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-secondary to-primary shadow-[0_0_15px_rgba(20,184,166,0.5)] flex items-center justify-center text-white">
                            <UserPlus size={18} />
                        </div>
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight text-white mb-2">
                        Create Account
                    </h2>
                    <p className="text-gray-400">Join the AlterAI ecosystem</p>
                </div>

                <form className="space-y-4" onSubmit={handleRegister}>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1.5 ml-1">Full Name</label>
                        <input name="name" required className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" placeholder="John Doe" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1.5 ml-1">Email</label>
                        <input name="email" type="email" required className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" placeholder="name@university.edu" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1.5 ml-1">Password</label>
                        <input name="password" type="password" required className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" placeholder="••••••••" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1.5 ml-1">Role</label>
                        <select name="role" className="w-full bg-black/20 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all">
                            <option value="STUDENT" className="bg-gray-900">Student</option>
                            <option value="FACULTY" className="bg-gray-900">Faculty</option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full glass-button group relative flex items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold text-white shadow-lg bg-gradient-to-r from-secondary to-teal-600 hover:brightness-110 mt-4"
                    >
                        {loading ? <Loader2 size={18} className="animate-spin" /> : "Sign Up"}
                        {!loading && <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />}
                    </button>
                </form>

                <div className="mt-6 text-center text-sm">
                    <p className="text-gray-500">
                        Already have an account?{" "}
                        <Link href="/login" className="text-teal-400 hover:text-white transition-colors font-medium">
                            Sign In
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
