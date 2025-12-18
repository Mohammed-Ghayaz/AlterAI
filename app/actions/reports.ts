"use server";

import db from "@/lib/db";

export async function getStudentReports() {
    try {
        const students = await db.studentProfile.findMany({
            include: {
                user: true,
                submissions: {
                    select: { status: true, score: true, question: { select: { type: true, difficulty: true } } }
                },
                participations: true,
                battleMatches1: { select: { status: true, winnerId: true } }, // As Player 1
                battleMatches2: { select: { status: true, winnerId: true } }, // As Player 2
            }
        });

        // Transform data for UI
        return students.map(s => {
            // Basic aggregation (mock logic for "Skill Metrics" update, normally calculated on submission)
            const totalSubmissions = s.submissions.length;
            const passed = s.submissions.filter(sub => sub.status === 'PASSED').length;

            let battlesWon = 0;
            battlesWon += s.battleMatches1.filter(m => m.winnerId === s.id).length;
            battlesWon += s.battleMatches2.filter(m => m.winnerId === s.id).length;

            return {
                id: s.id,
                name: s.user.name,
                email: s.user.email,
                skills: s.skillMetrics ? JSON.parse(s.skillMetrics) : {},
                stats: {
                    battlesWon,
                    totalSubmissions,
                    passRate: totalSubmissions > 0 ? Math.round((passed / totalSubmissions) * 100) : 0
                }
            };
        });
    } catch (error) {
        console.error(error);
        return [];
    }
}
