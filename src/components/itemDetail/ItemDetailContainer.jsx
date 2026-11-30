import React from 'react'
import './ItemDetailContainer.css';
import { useProduct } from '../../hooks/useProduct';

const ItemDetailContainer = () => {
    /* implementacion stock personalizado para filtrar producto por id */
    const {data, loading, error} = useProduct("01");
  return (
    <div className='item-detail-container'>
         
    </div>
  )
}

export default ItemDetailContainer;