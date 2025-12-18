"use client";

import { createHackathon } from "@/app/actions/hackathon";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CreateHackathonPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setLoading(true);
        const formData = new FormData(e.currentTarget);

        // Simple conversion, in real app use strict validation (zod)
        const data = {
            title: formData.get("title") as string,
            description: formData.get("description") as string,
            startTime: new Date(formData.get("startTime") as string),
            endTime: new Date(formData.get("endTime") as string),
        };

        const res = await createHackathon(data);

        if (res.success) {
            router.push("/dashboard/faculty/hackathons");
        } else {
            alert("Failed to create hackathon");
        }
        setLoading(false);
    };

    return (
        <div className="p-8 bg-gray-900 min-h-screen text-white flex justify-center">
            <div className="w-full max-w-2xl bg-gray-800 rounded-xl p-8 border border-gray-700 shadow-xl">
                <h1 className="text-2xl font-bold mb-6">Create New Hackathon</h1>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Event Title</label>
                        <input name="title" required className="w-full bg-gray-700 border-gray-600 rounded-md text-white p-2 focus:ring-2 focus:ring-teal-500 outline-none" placeholder="e.g. Winter Code Fest 2025" />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-400 mb-1">Description</label>
                        <textarea name="description" required rows={4} className="w-full bg-gray-700 border-gray-600 rounded-md text-white p-2 focus:ring-2 focus:ring-teal-500 outline-none" placeholder="Event details..." />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Start Time</label>
                            <input name="startTime" type="datetime-local" required className="w-full bg-gray-700 border-gray-600 rounded-md text-white p-2 focus:ring-2 focus:ring-teal-500 outline-none" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">End Time</label>
                            <input name="endTime" type="datetime-local" required className="w-full bg-gray-700 border-gray-600 rounded-md text-white p-2 focus:ring-2 focus:ring-teal-500 outline-none" />
                        </div>
                    </div>

                    <div className="pt-4 flex justify-end gap-4">
                        <button type="button" onClick={() => router.back()} className="px-4 py-2 text-gray-400 hover:text-white transition-colors">Cancel</button>
                        <button type="submit" disabled={loading} className="px-6 py-2 bg-gradient-to-r from-teal-500 to-blue-600 rounded-md font-medium shadow-lg shadow-teal-500/20 hover:opacity-90 disabled:opacity-50 transition-all">
                            {loading ? "Creating..." : "Create Event"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
