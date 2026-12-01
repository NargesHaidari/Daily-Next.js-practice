"use client"

import Link from "next/link";
import { useContext } from "react";
import { CartContext } from "../contexts/CartContext";


export default function ClientFile() {

    const {cart , removeFromCart, productAmount} = useContext(CartContext);

    const total = cart.reduce(
        (sum, product) => sum + product.price * product.quantity,
        0
    );

    console.log(cart)

    return (
        <div className="min-h-screen bg-gray-100 p-6 pt-24">

            <div className="max-w-4xl mx-auto">

                <h1 className="text-2xl font-bold mb-6 text-gray-800">
                    My Cart ({cart.length})
                </h1>

                <div className="bg-white rounded-xl p-5 shadow-sm">

                    {cart.length === 0 ? (
                        <p className="text-gray-500 text-center py-8">
                            Your cart is empty
                        </p>
                    ) : (
                        cart.map((product) => (
                            <div
                                key={product.id}
                                className="flex items-center gap-4 border-b py-4"
                            >
                                <img
                                    src={product.image}
                                    alt={product.title}
                                    className="w-20 h-20 object-contain"
                                />

                                <div className="flex-1">
                                    <h2 className="font-semibold text-gray-800">
                                        {product.title}
                                    </h2>
                                </div>

                                <p className="font-bold text-blue-600">
                                    ${product.price.toFixed(2)}
                                </p>

                                <input onChange={(event)=>{productAmount(product.id, Number(event.target.value))}} className="w-10 border px-1 rounded" type="number" value={product.quantity} min="1" />

                                <button
                                    onClick={()=>{removeFromCart(product.id)}}
                                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg transition"
                                >
                                    Remove
                                </button>
                            </div>
                        ))
                    )}

                    {cart.length > 0 && (
                        <div className="flex justify-between items-center mt-6">
                            <span className="font-bold text-gray-700">
                                Total:
                            </span>

                            <span className="text-xl font-bold text-blue-600">
                                ${total.toFixed(2)}
                            </span>
                        </div>
                    )}

                    <Link
                        href="/"
                        className="block text-center bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg mt-6 transition"
                    >
                        Continue Shopping
                    </Link>

                </div>
            </div>
        </div>
    );
}
