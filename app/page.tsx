import Link from "next/link";
import { ArrowRight, Terminal, Sword, Zap, Shield, LayoutDashboard } from "lucide-react";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export default async function LandingPage() {
  const session = await getServerSession(authOptions);

  return (
    <div className="min-h-screen bg-[#030712] text-white selection:bg-indigo-500/30">
      {/* Navigation */}
      <nav className="border-b border-white/5 bg-black/20 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <span className="font-bold text-lg">A</span>
            </div>
            <span className="font-bold text-xl tracking-tight">AlterAI</span>
          </div>
          <div className="flex gap-4">
            {session ? (
              <Link href="/dashboard" className="px-4 py-2 text-sm font-medium bg-white text-black rounded-lg hover:bg-gray-100 transition-colors flex items-center gap-2">
                <LayoutDashboard size={16} />
                Dashboard
              </Link>
            ) : (
              <>
                <Link href="/login" className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors">
                  Sign In
                </Link>
                <Link href="/signup" className="px-4 py-2 text-sm font-medium bg-white text-black rounded-lg hover:bg-gray-100 transition-colors">
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-indigo-600/20 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-8 animate-float">
            <span className="flex h-2 w-2 rounded-full bg-teal-400 animate-pulse"></span>
            <span className="text-xs font-medium text-teal-300 tracking-wide uppercase">New: Battle Arena Live</span>
          </div>

          <h1 className="text-6xl md:text-7xl font-bold tracking-tight mb-8">
            The Operating System for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-teal-400">
              Tech Campuses
            </span>
          </h1>

          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed">
            Unify hackathons, coding battles, and skill assessments in one platform.
            Empower faculty with real-time insights and give students a competitive edge.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {session ? (
              <Link href="/dashboard" className="group px-8 py-4 bg-indigo-600 hover:bg-indigo-500 rounded-xl font-bold text-lg transition-all shadow-lg shadow-indigo-600/25 flex items-center gap-2">
                Proceed to Dashboard
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            ) : (
              <Link href="/signup" className="group px-8 py-4 bg-indigo-600 hover:bg-indigo-500 rounded-xl font-bold text-lg transition-all shadow-lg shadow-indigo-600/25 flex items-center gap-2">
                Deploy Campus Suite
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            )}

            <Link href="#features" className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl font-medium text-lg transition-all">
              View Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="glass-panel p-8 rounded-2xl group hover:border-indigo-500/30 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-indigo-500/10 flex items-center justify-center mb-6 group-hover:bg-indigo-500/20 transition-colors">
                <Terminal size={24} className="text-indigo-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">Hackathon Engine</h3>
              <p className="text-gray-400 leading-relaxed">
                Automate event management, submission tracking, and result compilation.
                Focus on the innovation, not the logistics.
              </p>
            </div>

            {/* Card 2 */}
            <div className="glass-panel p-8 rounded-2xl group hover:border-orange-500/30 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center mb-6 group-hover:bg-orange-500/20 transition-colors">
                <Sword size={24} className="text-orange-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">1v1 Battle Arena</h3>
              <p className="text-gray-400 leading-relaxed">
                Real-time competitive coding duels. Match students by skill level
                and watch them solve problems head-to-head.
              </p>
            </div>

            {/* Card 3 */}
            <div className="glass-panel p-8 rounded-2xl group hover:border-teal-500/30 transition-colors">
              <div className="w-12 h-12 rounded-lg bg-teal-500/10 flex items-center justify-center mb-6 group-hover:bg-teal-500/20 transition-colors">
                <Zap size={24} className="text-teal-400" />
              </div>
              <h3 className="text-xl font-bold mb-3">Skill Signals</h3>
              <p className="text-gray-400 leading-relaxed">
                Go beyond grades. Track granular skills like "Debugging", "Optimization",
                and "System Design" through active participation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 bg-black/40">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-gray-400">
            <Shield size={16} />
            <span className="text-sm">Secure & Auditable Infrastructure</span>
          </div>
          <p className="text-gray-600 text-sm">© 2025 AlterAI Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
