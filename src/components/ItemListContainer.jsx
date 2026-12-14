import { useEffect, useState } from 'react';
import ItemList from './ItemList';
import './ItemListContainer.css'
import { getByCategory, getProducts } from '../mocks/products';
import { useParams } from 'react-router-dom';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../service/firebase';

export default function ItemListContainer(props) {
    /* aplicamos object destructuring */
    const {greeting}= props;
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const {cat : category} = useParams(); // hook para obtener el parámetro de la categoría
   /*FIREBASE */
  /* el filtro de categorias se puede hacer con query y con where */
  useEffect(()=>{
    //1-se accede al documento items
    const prodCollQuery = category  ? query(collection(db, "items"), where("category", "==", category)) : collection(db, "items");
  //2-se piden los datos
    getDocs(prodCollQuery)
    //3-validacion
    .then((res)=> {
      const list = res.docs.map((doc)=>{
        return {
          id:doc.id,
          ...doc.data()
        }
      })
      setProducts(list);//agrega al estado los datos
    })
    .catch((error)=>console.log(error))
    .finally(()=>setLoading(false))
  },[category])
  return (
   <div className="item-list-container w-100 pb-5 d-flex flex-column align-items-center ">
      <div className="container text-center py-5 px-3">
        <h1 className="title">{category ? `Explorando categoría: ${category}` : greeting}</h1>
        <p className="brand-description">
          En <strong>HCS (Helix Carriers & Sleeves)</strong>, diseñamos maletas,
          carteras y estuches urbanos de alta calidad. Inspirados en diseño
          funcional, seleccionando cuero premium y aplicando costuras reforzadas
          de alta resistencia para garantizar que tu objetos personales soporten
          el ritmo de la ciudad. Con <strong>Helix</strong>, tus pertenencias
          viajan seguras a donde sea que vayas.
        </p>
      </div>
      
      <ItemList products={products} loading={loading} error={error} />
    </div>
  )
}
