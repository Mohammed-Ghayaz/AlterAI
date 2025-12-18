"use client";

import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";

export default function SignOutButton() {
    return (
        <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="flex w-full items-center gap-3 text-gray-400 hover:text-red-400 transition-colors px-3 py-2 rounded-lg hover:bg-white/5"
        >
            <LogOut size={20} />
            <span className="font-medium">Sign Out</span>
        </button>
    );
}
