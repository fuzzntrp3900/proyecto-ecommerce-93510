import { createContext, useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

/* context global del carrito */
const CartContext = createContext();

/* componente proveedor del contexto */
const CartProvider = ({children}) => {
    /* estado del carrito de compras */
    const [cart, setCart] = useLocalStorage("cart", []);
    /* funcion para agregar productos al carrito */
    const addItem = (product) => {
        //si el producto ya está en el carrito, actualizamos la cantidad
        if(isInCart(product.id)){
            setCart((prevCart) => prevCart.map((p) => p.id === product.id ? {...p, quantity: p.quantity + product.quantity} : p));
            return;
        }
        //si el producto no está en el carrito, lo agregamos
        setCart((prevCart) => [...prevCart, product]);
    };
    /* valida si el producto ya está en el carrito */
    const isInCart = (productId) => {
        return cart.some((product) => product.id === productId);
    }
     /* funcion para obtener la cantidad total de productos en el carrito */
    const totalQuantity = () =>{
        const quantity = cart.reduce((total, productCart) => total + productCart.quantity, 0);
        return quantity;
    }
    /* funcion para vaciar el carrito por completo */
    const clear = () => {
        setCart([]);
    }
    /* elimina un carrito por id */
    const removeItem = (itemId) => {
        setCart((prevCart) => prevCart.filter((product) => product.id !== itemId));
        
    }
    return (
        <CartContext.Provider value={{cart, addItem, totalQuantity, removeItem, clear
        }}>
            
            {children}
        </CartContext.Provider>
    )
}   

export {CartContext, CartProvider};