import { getBattlePools } from "@/app/actions/battles";
import Link from "next/link";
import { Sword, Zap, Trophy, Users } from "lucide-react";

export default async function StudentBattleList() {
    const pools = await getBattlePools();

    return (
        <div className="p-8 min-h-screen text-white">
            <div className="mb-12 border-b border-white/10 pb-6">
                <h1 className="text-4xl font-bold text-white flex items-center gap-3">
                    <span className="p-3 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 text-white shadow-lg shadow-orange-500/20">
                        <Sword size={32} />
                    </span>
                    Battle Arena
                </h1>
                <p className="text-gray-400 mt-2 text-lg ml-1">Challenge peers to real-time coding duels</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {pools.map((pool) => (
                    <div key={pool.id} className="glass-panel p-8 rounded-3xl relative overflow-hidden group hover:border-orange-500/50 transition-all">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl -mr-16 -mt-16 pointer-events-none"></div>

                        <div className="relative z-10 flex flex-col h-full">
                            <div className="flex justify-between items-start mb-6">
                                <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase ${pool.difficulty === 'HARD' ? 'bg-red-500/20 text-red-500 border border-red-500/30' :
                                        pool.difficulty === 'MEDIUM' ? 'bg-yellow-500/20 text-yellow-500 border border-yellow-500/30' :
                                            'bg-green-500/20 text-green-500 border border-green-500/30'}
                    `}>
                                    {pool.difficulty}
                                </span>
                                <Zap className="text-orange-500 opacity-50 group-hover:opacity-100 transition-opacity" />
                            </div>

                            <h2 className="text-2xl font-bold mb-3 group-hover:text-orange-400 transition-colors">{pool.name}</h2>
                            <p className="text-gray-400 text-sm mb-8 leading-relaxed flex-grow">
                                {pool.description || "Enter the arena to test your skills."}
                            </p>

                            <div className="mt-auto">
                                <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                                    <div className="flex items-center gap-2">
                                        <Users size={16} />
                                        <span>High Activity</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Trophy size={16} />
                                        <span>Ranked</span>
                                    </div>
                                </div>

                                <Link
                                    href={`/battle/${pool.id}`}
                                    className="block w-full text-center glass-button py-3 rounded-xl font-bold text-white bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-500 hover:to-red-500 shadow-lg shadow-orange-600/20 transition-all transform group-hover:scale-[1.02]"
                                >
                                    Enter Queue
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
                {pools.length === 0 && (
                    <div className="col-span-full py-12 text-center text-gray-500 italic">
                        No battle pools available at the moment. Check back later.
                    </div>
                )}
            </div>
        </div>
    );
}
