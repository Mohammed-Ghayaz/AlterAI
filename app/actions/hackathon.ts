"use server";

import db from "@/lib/db";
import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";

export async function createHackathon(data: {
    title: string;
    description: string;
    startTime: Date;
    endTime: Date;
    coordinatorId?: string;
}) {
    try {
        const hackathon = await db.hackathon.create({
            data: {
                title: data.title,
                description: data.description,
                startTime: data.startTime,
                endTime: data.endTime,
                status: "DRAFT",
                coordinatorId: data.coordinatorId,
            },
        });
        revalidatePath("/dashboard/faculty/hackathons");
        return { success: true, hackathon };
    } catch (error) {
        console.error("Failed to create hackathon:", error);
        return { success: false, error: "Failed to create hackathon" };
    }
}

export async function getHackathons() {
    try {
        return await db.hackathon.findMany({
            orderBy: { startTime: "desc" },
            include: {
                _count: {
                    select: { participants: true, stages: true },
                },
            },
        });
    } catch (error) {
        return [];
    }
}
