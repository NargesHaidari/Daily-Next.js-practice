"use client"

import { createContext, useState } from "react";


export const CartContext = createContext();

export function CartProvider({children}){

    const [cart, setCart] = useState([]);

    function addToCart(product){
        setCart(prev => {
            let selectedProduct = prev.find(p => p.id == product.id);

            if(!selectedProduct){
                return [...prev, {...product, quantity: 1}]
            }

            return prev.map(p => (
                p.id == product.id?
                {...p, quantity: p.quantity+1}:
                p
            ))
        })


        alert(product.title + "added to cart");
    }

    function removeFromCart(productId){
        setCart(prev => prev.filter(product => product.id != productId))
    }

    function productAmount(productId, productValue){
        setCart(prev => {
                return prev.map(p => (
                p.id == productId?
                {...p, quantity: productValue}:
                p
            ))
        })
    }

    return(
        <CartContext.Provider value={{cart, addToCart, removeFromCart, productAmount}}>
            {children}
        </CartContext.Provider>
    )

}