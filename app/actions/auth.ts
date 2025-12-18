"use server";

import db from "@/lib/db";
import { Prisma } from "@prisma/client";

export async function registerUser(formData: FormData) {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string; // Note: In prod, Hash this!
    const role = formData.get("role") as string || "STUDENT";

    if (!email || !password || !name) {
        return { success: false, error: "Missing fields" };
    }

    try {
        const existing = await db.user.findUnique({ where: { email } });
        if (existing) {
            return { success: false, error: "User already exists" };
        }

        // Create User
        const user = await db.user.create({
            data: {
                name,
                email,
                role, // Allow selecting role for demo? Or default to STUDENT.
                image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
            }
        });

        // Create Profile based on role
        if (role === "STUDENT") {
            await db.studentProfile.create({ data: { userId: user.id } });
        } else if (role === "FACULTY") {
            await db.facultyProfile.create({ data: { userId: user.id, department: "General" } });
        }

        return { success: true };
    } catch (error) {
        console.error("Registration error:", error);
        return { success: false, error: "Registration failed" };
    }
}
