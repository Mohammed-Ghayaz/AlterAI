import { getStudentReports } from "@/app/actions/reports";
import { Download, BarChart2 } from "lucide-react";

export default async function ReportsPage() {
    const students = await getStudentReports();

    return (
        <div className="p-8 bg-gray-900 min-h-screen text-white">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <BarChart2 size={32} className="text-purple-500" />
                        Performance Analytics
                    </h1>
                    <p className="text-gray-400 mt-1">Global student skill signals & activity logs</p>
                </div>
                <button className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 px-4 py-2 rounded-md font-medium transition-colors">
                    <Download size={18} />
                    Export CSV
                </button>
            </div>

            <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden shadow-xl">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-900 border-b border-gray-700">
                                <th className="p-4 font-semibold text-gray-400">Student</th>
                                <th className="p-4 font-semibold text-gray-400">Skill Signal (Logic)</th>
                                <th className="p-4 font-semibold text-gray-400">Skill Signal (Debug)</th>
                                <th className="p-4 font-semibold text-gray-400">Battles Won</th>
                                <th className="p-4 font-semibold text-gray-400">Pass Rate</th>
                                <th className="p-4 font-semibold text-gray-400">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700">
                            {students.map((s) => (
                                <tr key={s.id} className="hover:bg-gray-750/50 transition-colors">
                                    <td className="p-4">
                                        <div className="font-medium text-white">{s.name}</div>
                                        <div className="text-sm text-gray-500">{s.email}</div>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-24 h-2 bg-gray-700 rounded-full overflow-hidden">
                                                <div className="h-full bg-blue-500" style={{ width: `${s.skills.logic || 0}%` }}></div>
                                            </div>
                                            <span className="text-sm font-mono">{s.skills.logic || 0}</span>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-24 h-2 bg-gray-700 rounded-full overflow-hidden">
                                                <div className="h-full bg-pink-500" style={{ width: `${s.skills.debugging || 0}%` }}></div>
                                            </div>
                                            <span className="text-sm font-mono">{s.skills.debugging || 0}</span>
                                        </div>
                                    </td>
                                    <td className="p-4 font-mono text-orange-400 font-bold">{s.stats.battlesWon} 🏆</td>
                                    <td className="p-4">
                                        <span className={`px-2 py-1 rounded text-xs font-bold ${s.stats.passRate > 80 ? 'bg-green-900 text-green-300' :
                                                s.stats.passRate > 50 ? 'bg-yellow-900 text-yellow-300' : 'bg-red-900 text-red-300'
                                            }`}>
                                            {s.stats.passRate}%
                                        </span>
                                    </td>
                                    <td className="p-4 text-gray-500 text-sm">Active</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
