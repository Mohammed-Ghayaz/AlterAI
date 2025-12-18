import { getBattlePools } from "@/app/actions/battles";
import Link from "next/link";
import { Sword, Users, Layers, Plus } from "lucide-react";

export default async function BattleDashboard() {
    const pools = await getBattlePools();

    return (
        <div className="p-8 min-h-screen text-white">
            <div className="flex justify-between items-center mb-12">
                <div>
                    <h1 className="text-4xl font-bold text-white flex items-center gap-3">
                        <span className="p-2 rounded-lg bg-orange-500/20 text-orange-400">
                            <Sword size={32} />
                        </span>
                        Battle Arena
                    </h1>
                    <p className="text-gray-400 mt-2 text-lg">Real-time 1v1 coding competitions</p>
                </div>
                <button
                    className="flex items-center gap-2 glass-button px-6 py-3 rounded-xl font-bold text-white bg-orange-600/80 hover:bg-orange-500 shadow-lg shadow-orange-500/20 transition-all"
                >
                    <Plus size={20} />
                    Create Pool
                </button>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {pools.length === 0 ? (
                    <div className="col-span-full text-center py-20 bg-white/5 rounded-3xl border border-dashed border-white/10">
                        <h3 className="text-xl font-medium text-gray-300">No active pools</h3>
                        <p className="text-gray-500 mt-2">Create a battle pool to start matchmaking.</p>
                    </div>
                ) : (
                    pools.map((pool) => (
                        <div key={pool.id} className="glass-panel p-6 rounded-2xl hover:border-orange-500/50 transition-all flex flex-col justify-between group">
                            <div>
                                <div className="flex justify-between items-start mb-4">
                                    <div className={`
                    w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold
                    ${pool.difficulty === 'HARD' ? 'bg-red-500/20 text-red-400' :
                                            pool.difficulty === 'MEDIUM' ? 'bg-yellow-500/20 text-yellow-400' :
                                                'bg-green-500/20 text-green-400'}
                  `}>
                                        {pool.difficulty[0]}
                                    </div>
                                    <span className="text-xs font-mono text-gray-500 bg-white/5 px-2 py-1 rounded">ID: {pool.id.slice(0, 6)}</span>
                                </div>

                                <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-orange-400 transition-colors">{pool.name}</h3>
                                <p className="text-gray-400 text-sm mb-6">{pool.description || "No description provided."}</p>
                            </div>

                            <div className="flex items-center justify-between pt-6 border-t border-white/5">
                                <div className="flex items-center gap-2 text-gray-400">
                                    <Layers size={16} />
                                    <span className="text-sm">{pool.questions.length} Questions</span>
                                </div>
                                <div className="flex items-center gap-2 text-gray-400">
                                    <Users size={16} />
                                    <span className="text-sm">Active Queue</span>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
