import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    console.log("Start seeding...");

    // Create Users
    const admin = await prisma.user.upsert({
        where: { email: "admin@alterai.com" },
        update: {},
        create: {
            email: "admin@alterai.com",
            name: "Admin User",
            role: "ADMIN",
        },
    });

    const faculty = await prisma.user.upsert({
        where: { email: "faculty@alterai.com" },
        update: {},
        create: {
            email: "faculty@alterai.com",
            name: "Dr. Faculty",
            role: "FACULTY",
            facultyProfile: {
                create: {
                    department: "Computer Science",
                },
            },
        },
    });

    const student = await prisma.user.upsert({
        where: { email: "student@alterai.com" },
        update: {},
        create: {
            email: "student@alterai.com",
            name: "Jane Student",
            role: "STUDENT",
            studentProfile: {
                create: {
                    skillMetrics: JSON.stringify({ logic: 70, debugging: 40 }),
                },
            },
        },
    });

    console.log({ admin, faculty, student });

    // Create Sample Questions
    const q1 = await prisma.question.create({
        data: {
            title: "Fix the Loop",
            description: "The following loop causes an infinite cycle. Fix it.",
            type: "BUG_FIX",
            difficulty: "EASY",
            tags: "loops, debugging",
            testCases: JSON.stringify([
                { input: "3", output: "0,1,2" },
            ]),
        },
    });

    console.log({ q1 });

    console.log("Seeding finished.");
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
