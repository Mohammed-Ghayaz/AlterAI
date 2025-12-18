"use server";

import db from "@/lib/db";
import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";

export async function createBattlePool(data: {
    name: string;
    difficulty: string;
    description: string;
}) {
    try {
        const pool = await db.battlePool.create({
            data: {
                name: data.name,
                difficulty: data.difficulty,
                description: data.description,
            },
        });
        revalidatePath("/dashboard/faculty/battles");
        return { success: true, pool };
    } catch (error) {
        console.error("Failed to create battle pool:", error);
        return { success: false, error: "Failed to create pool" };
    }
}

export async function getBattlePools() {
    try {
        return await db.battlePool.findMany({
            include: {
                _count: { select: { questions: true, matches: true } },
            },
            orderBy: { id: "desc" },
        });
    } catch (error) {
        return [];
    }
}
