"use client"

import Link from "next/link";
import { useContext } from "react";
import { CartContext } from "../contexts/CartContext";

export default function Product({product}){

    const {addToCart} = useContext(CartContext);

    return(
        <div className="bg-gradient-to-br  from-[#dceafa] via-[#c5d9ef] to-[#a9c5e2] p-6 m-2 border border-white/70 rounded-2xl shadow-lg hover:shadow-xl transition duration-300">

            <img
                src={product.image}
                alt={product.title}
                className="w-full h-48 object-contain p-3 mb-4"
            />

            <h2 className="text-lg font-semibold text-gray-800 line-clamp-2 mb-2">
                {product.title}
            </h2>

            <p className="text-xl font-bold text-blue-600 mb-4">
                ${product.price}
            </p>

            <button onClick={()=>{addToCart(product)}} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition duration-200 mb-3">
                Add to cart
            </button>

            <Link
                href={`/product-details/${product.id}`}
                className="block text-center text-blue-600 hover:text-blue-800 text-sm font-medium"
            >
                Details
            </Link>

        </div>
    )
}