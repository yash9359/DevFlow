"use client";

import { useAuthStore } from "@/store/Auth"
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

const Layout = ({ children }: { children: React.ReactNode }) => {

    const { session } = useAuthStore();
    const router = useRouter();

    // agar pehle se login(session hai) ho bhai home page mai nikal jao tera yaha koi hi nahi
    useEffect(() => {
        if (session) {
            router.replace("/");;
        }
    }, [session, router]);

    if (session) {
        return null;
    }

    return (
        <div className="">
            <div className="">
                {children}
            </div>
        </div>
    )

}

export default Layout