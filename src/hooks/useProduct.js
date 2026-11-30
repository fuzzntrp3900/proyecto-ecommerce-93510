import { useEffect, useState } from "react";
import { getProductById } from "../mocks/products";

/* recibe el id del producto por parametro del  hook */
export const useProduct = (id) =>{
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(()=>{
        const loadProduct = async() =>{
            try {
                const product = await getProductById(id);
                setData(product);
            } catch (error) {
                setError(error.message);
            }finally{
                setLoading(false);
            }
        }
        loadProduct();
    }, [id]);
    return {data, loading, error};//retorna los valores de estados
}