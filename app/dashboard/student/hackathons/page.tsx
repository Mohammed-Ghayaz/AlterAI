import { getHackathons } from "@/app/actions/hackathon";
import Link from "next/link";
import { Calendar, Play } from "lucide-react";

export default async function StudentHackathonList() {
    const hackathons = await getHackathons();

    return (
        <div className="p-8 bg-gray-900 min-h-screen text-white">
            <h1 className="text-3xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
                Competitions
            </h1>

            <div className="grid gap-6 md:grid-cols-2">
                {hackathons.map((h) => (
                    <div key={h.id} className="relative overflow-hidden group bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-purple-500/50 hover:shadow-purple-900/20 transition-all shadow-xl">
                        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <Calendar size={100} />
                        </div>

                        <div className="relative z-10">
                            <span className="inline-block px-2 py-0.5 rounded-full text-xs font-bold bg-gray-700 text-gray-300 mb-3">
                                {h.status}
                            </span>
                            <h2 className="text-2xl font-bold mb-2 text-white">{h.title}</h2>
                            <p className="text-gray-400 mb-6">{h.description}</p>

                            <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                                <span>Starts: {h.startTime.toLocaleDateString()}</span>
                                <span>•</span>
                                <span>Duration: {Math.round((h.endTime.getTime() - h.startTime.getTime()) / 3600000)}h</span>
                            </div>

                            <button className="flex items-center gap-2 bg-white text-gray-900 px-5 py-2.5 rounded-full font-bold hover:bg-gray-100 transition-colors">
                                <Play size={16} fill="currentColor" />
                                Enter Arena
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
