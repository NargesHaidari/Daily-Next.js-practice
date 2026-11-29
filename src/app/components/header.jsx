
import Link from "next/link";

export default function Header() {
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

                </div>
            </nav>
        </header>
    );
}
