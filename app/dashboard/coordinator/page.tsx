import { getHackathons } from "@/app/actions/hackathon";
import { CheckSquare, UserCheck, MessageSquare } from "lucide-react";

export default async function CoordinatorDashboard() {
    const hackathons = await getHackathons();

    // Filter for active events typically, but showing all for demo
    return (
        <div className="p-8 bg-gray-900 min-h-screen text-white">
            <div className="mb-8 border-b border-gray-800 pb-4">
                <h1 className="text-3xl font-bold text-teal-400">Coordinator Console</h1>
                <p className="text-gray-400 mt-1">Verify hackathon features and integrity</p>
            </div>

            <div className="grid gap-6">
                {hackathons.map((h) => (
                    <div key={h.id} className="bg-gray-800 p-6 rounded-lg border border-gray-700">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h2 className="text-xl font-bold">{h.title}</h2>
                                <p className="text-sm text-gray-400">{h.status} • {h.participants.length || 0} Participants</p>
                            </div>
                            <button className="px-4 py-2 bg-teal-600/20 text-teal-400 hover:bg-teal-600/30 rounded border border-teal-600/50 font-medium transition-colors">
                                Open Evaluation Tool
                            </button>
                        </div>

                        {/* Simulated Checklist Interface */}
                        <div className="mt-4 bg-gray-900/50 p-4 rounded border border-gray-800">
                            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">Pending Verifications</h3>

                            <div className="space-y-2">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="flex items-center justify-between p-3 bg-gray-800 rounded hover:bg-gray-750 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-indigo-900 flex items-center justify-center text-xs font-bold">
                                                T{i}
                                            </div>
                                            <div>
                                                <p className="font-medium text-sm">Team Alpha-{i}</p>
                                                <p className="text-xs text-gray-500">Submitted 5m ago</p>
                                            </div>
                                        </div>

                                        <div className="flex gap-2">
                                            <button className="p-2 hover:bg-green-900/50 text-gray-400 hover:text-green-400 rounded transition-colors" title="Pass Feature">
                                                <CheckSquare size={18} />
                                            </button>
                                            <button className="p-2 hover:bg-blue-900/50 text-gray-400 hover:text-blue-400 rounded transition-colors" title="Message">
                                                <MessageSquare size={18} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
