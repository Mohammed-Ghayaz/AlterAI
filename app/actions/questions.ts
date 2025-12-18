"use server";

import db from "@/lib/db";
import { Prisma } from "@prisma/client";

export async function getQuestions() {
    try {
        const questions = await db.question.findMany({
            orderBy: { createdAt: "desc" },
        });
        return questions;
    } catch (error) {
        console.error("Error fetching questions:", error);
        return [];
    }
}

export async function createQuestion(data: Prisma.QuestionCreateInput) {
    try {
        const question = await db.question.create({
            data,
        });
        return { success: true, question };
    } catch (error) {
        console.error("Error creating question:", error);
        return { success: false, error: "Failed to create question" };
    }
}
