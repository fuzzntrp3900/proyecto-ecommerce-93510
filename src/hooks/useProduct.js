import { useEffect, useState } from "react";
import { getProductById } from "../mocks/products";
import { doc, getDoc } from "firebase/firestore";
import { db } from './../service/firebase';
/* recibe el id del producto por parametro del  hook */
export const useProduct = (id) =>{
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    /* obteniendo datos de firebase */
    useEffect(()=>{
        const docRef = doc(db, "items", id);
        //pido datos
        getDoc(docRef)
        .then((res)=>{
            const product = {id:res.id, ...res.data()}
            setData(product);
        })
        .catch((error)=>{
            setError(error.message);
        })
        .finally(()=>{
            setLoading(false);
        })
    }, [id]);
    return {data, loading, error};//retorna los valores de estados
}