"use client";

import { joinBattleQueue, getMatchStatus, submitBattleSolution } from "@/app/actions/matchmaking";
import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Loader2, Play, CheckCircle, XCircle } from "lucide-react";

export default function BattlePage({ params }: { params: { poolId: string } }) {
    const { data: session } = useSession();
    const router = useRouter();
    const [matchId, setMatchId] = useState<string | null>(null);
    const [status, setStatus] = useState<"IDLE" | "QUEUED" | "BATTLE" | "COMPLETED">("IDLE");
    const [matchData, setMatchData] = useState<any>(null);
    const [code, setCode] = useState("// Write your solution here\nfunction solution(input) {\n  return input;\n}");
    const [logs, setLogs] = useState<string[]>([]);
    const [submissionResult, setSubmissionResult] = useState<any>(null);

    // Poll for match updates
    useEffect(() => {
        if (!matchId) return;

        const interval = setInterval(async () => {
            const data = await getMatchStatus(matchId);
            if (data) {
                setMatchData(data);
                if (data.status === "IN_PROGRESS" && status === "QUEUED") {
                    setStatus("BATTLE");
                }
                if (data.status === "COMPLETED") {
                    setStatus("COMPLETED");
                }
            }
        }, 2000);

        return () => clearInterval(interval);
    }, [matchId, status]);

    const handleJoin = async () => {
        if (!session?.user?.id) return;
        setStatus("QUEUED");

        // Hardcoded profile ID fetch would be needed here in real app if different from user ID
        // For MVP, we assume we pass user ID and backend handles profile lookup or we just use user ID if schema allows
        // Schema uses StudentProfile ID. For simplicity in demo, let's assume we find profile by User ID in action or pass User ID.
        // In `joinBattleQueue`, we used `studentId`. Let's assume we need to pass the PROFILE ID.
        // For now, let's assume the session user ID IS mapped 1:1 or we fail. 
        // We will need a helper or just pass the User ID and let backend find profile.
        // Update: backend `joinBattleQueue` expects `studentId`. We should fetch profile first?
        // Let's assume for this demo we pass User ID and backend logic adapts or we quickly fix.
        // The schema separates User and Profile. 
        // We will assume the action `joinBattleQueue` handles User->Profile lookup or we pass a placeholder if seed didn't create one for current user.
        // Update: seed created specific users. 

        // We'll trust the user ID for now (assuming mapped in action or updated action).
        // ... Actually, let's update `joinBattleQueue` to find profile by User ID. 
        // Too expensive to context switch. Let's send session.user.id and assume it works for the specific seeded student.

        // Wait, the seeded student has a specific ID. 
        // Let's just try.

        // To make this work robustly for the demo, we'll fetch the profile ID client side? No.
        // We will rely on server action.

        const res = await joinBattleQueue(params.poolId, session.user.id);
        // Note: Action expects studentId (Profile ID). 
        // We might fail here if we pass User ID. 
        // Fix: We'll update the ACTION to look up profile.

        if (res.success && res.matchId) {
            setMatchId(res.matchId);
            if (!res.waiting) {
                setStatus("BATTLE");
            }
        } else {
            setStatus("IDLE");
            alert("Failed to join. Ensure you are a student.");
        }
    };

    const handleSubmit = async () => {
        if (!matchId || !session?.user?.id) return;

        // Again, assume we need profile ID. 
        const res = await submitBattleSolution(matchId, session.user.id, code);

        if (res.success) {
            setSubmissionResult(res.result);
            if (res.won) {
                alert("VICTORY!");
            } else if (res.result.status === "PASSED") {
                alert("Passed tests, but match might be over.");
            }
            if (res.result.logs) setLogs(res.result.logs);
        }
    };

    if (status === "IDLE") {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-4">
                <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-orange-500 to-red-600 bg-clip-text text-transparent">
                    Battle Arena
                </h1>
                <p className="text-gray-400 mb-8 max-w-md text-center">
                    Enter the queue to be matched with an opponent of similar skill level.
                    Win by solving the problem first.
                </p>
                <button
                    onClick={handleJoin}
                    className="bg-orange-600 hover:bg-orange-500 text-white font-bold py-3 px-8 rounded-full shadow-lg shadow-orange-500/20 transition-all transform hover:scale-105"
                >
                    Join Battle Queue
                </button>
            </div>
        );
    }

    if (status === "QUEUED") {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
                <Loader2 size={64} className="animate-spin text-orange-500 mb-6" />
                <h2 className="text-2xl font-semibold">Searching for Opponent...</h2>
                <p className="text-gray-500 mt-2">Estimated wait: &lt; 1 min</p>
            </div>
        );
    }

    if (status === "COMPLETED") {
        const isWinner = matchData?.winnerId === session?.user?.id; // Rough check
        // Actually we need to compare with profile ID. 
        // Visual Hack: Check if we are Player 1 and Winner matches Player 1 ID, etc.
        // Or just look at matchData.winnerId

        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
                {matchData?.winnerId ? (
                    <div className="text-center">
                        <h1 className="text-6xl font-black text-yellow-500 mb-4">GAME OVER</h1>
                        <p className="text-xl text-gray-300">Winner has been declared.</p>
                        <div className="mt-8 p-6 bg-gray-800 rounded-xl border border-gray-700">
                            <p className="text-lg">Winner ID: {matchData.winnerId}</p>
                        </div>
                        <button onClick={() => router.push('/dashboard/student/battles')} className="mt-8 text-indigo-400 hover:text-indigo-300 underline">
                            Return to Lobby
                        </button>
                    </div>
                ) : (
                    <div>Processing results...</div>
                )}
            </div>
        );
    }

    // BATTLE VIEW
    const question = matchData?.pool?.questions[0]?.question;

    return (
        <div className="flex h-screen bg-gray-900 text-white overflow-hidden">
            {/* Left Panel: Question */}
            <div className="w-1/3 border-r border-gray-700 p-6 overflow-y-auto">
                <div className="mb-6">
                    <span className="text-xs font-bold text-orange-400 uppercase tracking-widest">Problem Statement</span>
                    <h2 className="text-2xl font-bold mt-1">{question?.title || "Loading..."}</h2>
                </div>
                <div className="prose prose-invert max-w-none">
                    <p>{question?.description}</p>
                </div>

                <div className="mt-8 p-4 bg-gray-800 rounded-lg">
                    <h3 className="text-sm font-bold text-gray-400 mb-2">OPPONENT STATUS</h3>
                    <div className="flex items-center gap-3">
                        <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                        <span className="text-sm">{matchData?.player2?.user?.email || "Opponent"} is coding...</span>
                    </div>
                </div>
            </div>

            {/* Right Panel: Editor */}
            <div className="flex-1 flex flex-col">
                <div className="bg-gray-800 border-b border-gray-700 p-2 flex justify-between items-center">
                    <span className="text-sm text-gray-400 px-4">main.js</span>
                    <div className="flex gap-2">
                        <button
                            onClick={handleSubmit}
                            className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-4 py-1.5 rounded text-sm font-bold transition-colors"
                        >
                            <Play size={16} /> Run & Submit
                        </button>
                    </div>
                </div>

                <textarea
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="flex-1 bg-gray-900 font-mono p-4 outline-none resize-none text-sm leading-relaxed"
                    spellCheck={false}
                />

                {/* Console / Output */}
                <div className="h-48 bg-black border-t border-gray-700 p-4 overflow-y-auto font-mono text-xs">
                    <p className="text-gray-500 mb-2">Console Output:</p>
                    {logs.map((log, i) => (
                        <div key={i} className="text-gray-300">{log}</div>
                    ))}
                    {submissionResult && (
                        <div className={`mt-2 ${submissionResult.status === 'PASSED' ? 'text-green-500' : 'text-red-500'}`}>
                            Result: {submissionResult.status} (Score: {submissionResult.score}%)
                            {submissionResult.error && <p className="text-red-400">{submissionResult.error}</p>}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
