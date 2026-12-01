import { createContext } from "react";

/* context global del carrito */
const CartContext = createContext();

/* componente proveedor del contexto */
const CartProvider = ({children}) => {
}   

export {CartContext, CartProvider};