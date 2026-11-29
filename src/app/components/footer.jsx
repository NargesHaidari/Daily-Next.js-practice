
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 mt-16">

            <div className="max-w-7xl mx-auto px-6 py-12">

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">

                    {/* Logo & Description */}
                    <div>
                        <h2 className="text-2xl font-bold text-white mb-4">
                            MyStore<span className="text-blue-500">.</span>
                        </h2>

                        <p className="text-sm leading-7 text-gray-400">
                            Your trusted online store. Find quality products
                            at the best prices and enjoy a great shopping experience.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-4">
                            Quick Links
                        </h3>

                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link href="/" className="hover:text-blue-400 transition">
                                    Home
                                </Link>
                            </li>

                            <li>
                                <Link href="/" className="hover:text-blue-400 transition">
                                    Products
                                </Link>
                            </li>

                            <li>
                                <Link href="/cart" className="hover:text-blue-400 transition">
                                    Shopping Cart
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-white font-semibold text-lg mb-4">
                            Contact Us
                        </h3>

                        <ul className="space-y-3 text-sm text-gray-400">
                            <li>Email: support@mystore.com</li>
                            <li>Phone: +123 456 789</li>
                            <li>Address: Online Store</li>
                        </ul>
                    </div>

                </div>

                {/* Copyright */}
                <div className="border-t border-gray-700 mt-10 pt-6 text-center">
                    <p className="text-sm text-gray-500">
                        © {new Date().getFullYear()} MyStore. All rights reserved.
                    </p>
                </div>

            </div>
        </footer>
    );
}
