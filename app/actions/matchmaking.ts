"use server";

import db from "@/lib/db";
import { evaluationEngine } from "@/lib/evaluation/engine";
import { revalidatePath } from "next/cache";

/**
 * Simulates a matchmaking queue. 
 * In a real app, this would use Redis or a dedicated matching service.
 * For MVP/Monolith: We check for an existing OPEN match in the pool that needs a player,
 * otherwise we create a new match in WAITING state.
 */
export async function joinBattleQueue(poolId: string, userId: string) {
    try {
        // 1. Get Student Profile ID from User ID
        const studentProfile = await db.studentProfile.findUnique({
            where: { userId },
        });

        // If no profile, auto-create one for demo purposes (or fail)
        let studentId = studentProfile?.id;
        if (!studentId) {
            const newProfile = await db.studentProfile.create({
                data: { userId }
            });
            studentId = newProfile.id;
        }

        // 2. Check for open match in this pool
        const openMatch = await db.battleMatch.findFirst({
            where: {
                poolId,
                status: "WAITING",
                player2Id: null,      // Slot 2 is empty
                NOT: { player1Id: studentId } // Don't match with self
            },
        });

        if (openMatch) {
            // Join existing match
            const updatedMatch = await db.battleMatch.update({
                where: { id: openMatch.id },
                data: {
                    player2Id: studentId,
                    status: "IN_PROGRESS",
                    startTime: new Date(),
                },
            });
            return { success: true, matchId: updatedMatch.id };
        } else {
            // Create new match and wait
            const newMatch = await db.battleMatch.create({
                data: {
                    poolId,
                    player1Id: studentId,
                    status: "WAITING",
                },
            });
            return { success: true, matchId: newMatch.id, waiting: true };
        }
    } catch (error) {
        console.error("Matchmaking error:", error);
        return { success: false, error: "Failed to join queue" };
    }
}

export async function getMatchStatus(matchId: string) {
    try {
        const match = await db.battleMatch.findUnique({
            where: { id: matchId },
            include: {
                pool: {
                    include: {
                        questions: {
                            include: { question: true }
                        }
                    }
                },
                player1: { include: { user: true } },
                player2: { include: { user: true } },
            }
        });
        return match;
    } catch (error) {
        return null;
    }
}

export async function submitBattleSolution(matchId: string, userId: string, code: string) {
    try {
        const match = await db.battleMatch.findUnique({
            where: { id: matchId },
            include: {
                pool: { include: { questions: { include: { question: true } } } }
            }
        });

        if (!match || match.status !== "IN_PROGRESS") {
            return { success: false, error: "Match not active" };
        }

        // Assume 1 question per battle pool for MVP simplicity, or pick first
        const question = match.pool.questions[0]?.question;
        if (!question) return { success: false, error: "No question in pool" };

        // Evaluate
        const testCases = JSON.parse(question.testCases);
        const result = await evaluationEngine.evaluate(code, "javascript", testCases);

        // Resolve student profile
        const studentProfile = await db.studentProfile.findUnique({ where: { userId } });
        if (!studentProfile) return { success: false, error: "Profile not found" };

        const studentId = studentProfile.id;

        // Save Submission
        await db.submission.create({
            data: {
                studentId,
                questionId: question.id,
                hackathonId: null,
                battleMatchId: match.id,
                code,
                status: result.status,
                score: result.score,
                executionTime: result.executionTime,
                errorLog: result.error,
            }
        });

        // Check Win Condition (First to PASS)
        if (result.status === "PASSED") {
            await db.battleMatch.update({
                where: { id: matchId },
                data: {
                    status: "COMPLETED",
                    winnerId: studentId,
                    endTime: new Date(),
                }
            });
            revalidatePath(`/battle/${matchId}`);
            return { success: true, result, won: true };
        }

        return { success: true, result, won: false };

    } catch (error) {
        console.error("Submission error:", error);
        return { success: false, error: "Submission failed" };
    }
}
