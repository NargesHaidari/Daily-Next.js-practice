"use client";

import Link from "next/link";
import { useSession, signIn, signOut } from "next-auth/react";
import { useState, useEffect } from "react";

export default function Header() {
    const { data: session } = useSession();
    const [isRender, setIsRender] = useState(false);

    useEffect(() => {
        setIsRender(true);
    }, []);

    if (!isRender) {
        return null;
    }

    return (
        <header className="bg-white shadow-sm border-b border-gray-100 fixed top-0 left-0 right-0 h-20">
            <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                {/* Logo */}
                <Link href="/" className="text-2xl font-bold text-blue-600">MyStore</Link>

                {/* Navigation */}
                <div className="flex items-center gap-6">

                    <Link
                        href="/"
                        className="text-gray-600 hover:text-blue-600 transition font-medium"
                    >
                        Home
                    </Link>

                    <Link
                        href="/cart"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition font-medium"
                    >
                        Cart
                    </Link>

                    {/* بررسی وضعیت ورود کاربر */}
                    {session ? (
                        <div className="flex items-center gap-4">
                            <span className="text-gray-700 font-medium text-sm">
                                {session.user?.name}
                            </span>
                            <button
                                onClick={() => signOut()}
                                className="bg-red-500 hover:bg-red-600 cursor-pointer text-white px-4 py-2 rounded-lg transition font-medium text-sm"
                            >
                                Sign out
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={() => signIn("google")}
                            className="bg-green-600 hover:bg-green-700 cursor-pointer text-white px-5 py-2 rounded-lg transition font-medium"
                        >
                            Sign in
                        </button>
                    )}

                </div>
            </nav>
        </header>
    );
}