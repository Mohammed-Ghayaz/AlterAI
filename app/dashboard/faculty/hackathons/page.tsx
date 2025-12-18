import { getHackathons } from "@/app/actions/hackathon";
import Link from "next/link";
import { Calendar, Users, Clock, Plus, Terminal } from "lucide-react";

export default async function HackathonDashboard() {
    const hackathons = await getHackathons();

    return (
        <div className="p-8 min-h-screen text-white">
            <div className="flex justify-between items-center mb-12">
                <div>
                    <h1 className="text-4xl font-bold text-white flex items-center gap-3">
                        <span className="p-2 rounded-lg bg-indigo-500/20 text-indigo-400">
                            <Terminal size={32} />
                        </span>
                        Hackathon Engine
                    </h1>
                    <p className="text-gray-400 mt-2 text-lg">Manage events, verify skills, monitor progress</p>
                </div>
                <Link
                    href="/dashboard/faculty/hackathons/create"
                    className="flex items-center gap-2 glass-button px-6 py-3 rounded-xl font-bold text-white bg-indigo-600/80 hover:bg-indigo-500 shadow-lg shadow-indigo-500/20 transition-all"
                >
                    <Plus size={20} />
                    Create Event
                </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {hackathons.length === 0 ? (
                    <div className="col-span-full text-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/10">
                        <h3 className="text-xl font-medium text-gray-300">No events scheduled</h3>
                        <p className="text-gray-500 mt-2">Create your first hackathon to get started.</p>
                    </div>
                ) : (
                    hackathons.map((h) => (
                        <div key={h.id} className="group glass-panel rounded-2xl p-6 flex flex-col justify-between hover:border-indigo-500/50 transition-all relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                                <Terminal size={100} />
                            </div>

                            <div className="relative z-10">
                                <div className="flex justify-between items-start mb-6">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider border ${h.status === 'LIVE' ? 'bg-red-500/10 border-red-500/20 text-red-400 animate-pulse' :
                                            h.status === 'PUBLISHED' ? 'bg-green-500/10 border-green-500/20 text-green-400' :
                                                'bg-gray-700/50 border-gray-600/50 text-gray-400'
                                        }`}>
                                        {h.status}
                                    </span>
                                    <div className="text-right">
                                        <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Starts</p>
                                        <p className="text-sm font-mono text-gray-300">{h.startTime.toLocaleDateString()}</p>
                                    </div>
                                </div>

                                <h2 className="text-2xl font-bold mb-3 text-white group-hover:text-indigo-400 transition-colors">{h.title}</h2>
                                <p className="text-gray-400 text-sm line-clamp-2 mb-8 leading-relaxed">{h.description}</p>
                            </div>

                            <div className="flex items-center justify-between text-sm text-gray-500 pt-6 border-t border-white/5 relative z-10">
                                <div className="flex items-center gap-2">
                                    <Users size={16} className="text-indigo-400" />
                                    <span>{h._count.participants} Students</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock size={16} className="text-indigo-400" />
                                    <span>{Math.round((Number(h.endTime) - Number(h.startTime)) / 3600000)} hrs</span>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
