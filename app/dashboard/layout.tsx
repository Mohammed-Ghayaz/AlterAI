import Link from "next/link";
import { LayoutDashboard, Code2, Sword, Settings, LogOut } from "lucide-react";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen bg-[#030712] text-white overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 border-r border-white/5 bg-black/20 backdrop-blur-xl flex flex-col">
                <div className="p-6">
                    <div className="flex items-center gap-2 mb-8">
                        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                            <span className="font-bold">A</span>
                        </div>
                        <span className="font-bold text-lg tracking-tight">Campus Suite</span>
                    </div>

                    <nav className="space-y-1">
                        <NavItem href="/dashboard/faculty/hackathons" icon={<LayoutDashboard size={20} />} label="Hackathons" />
                        <NavItem href="/dashboard/faculty/battles" icon={<Sword size={20} />} label="Battle Arena" />
                        <NavItem href="/dashboard/faculty/questions" icon={<Code2 size={20} />} label="Question Bank" />
                        <NavItem href="/dashboard/admin/reports" icon={<Settings size={20} />} label="Reports" />
                    </nav>
                </div>

                <div className="mt-auto p-6 border-t border-white/5">
                    <Link href="/login" className="flex items-center gap-3 text-gray-400 hover:text-red-400 transition-colors px-3 py-2 rounded-lg hover:bg-white/5">
                        <LogOut size={20} />
                        <span className="font-medium">Sign Out</span>
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto bg-gradient-to-br from-[#030712] to-[#111827]">
                {children}
            </main>
        </div>
    );
}

function NavItem({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
    return (
        <Link
            href={href}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all group"
        >
            <span className="group-hover:text-indigo-400 transition-colors">{icon}</span>
            <span className="font-medium">{label}</span>
        </Link>
    );
}
