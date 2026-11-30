import { useState } from 'react'
import './ItemCount.css';
const ItemCount = (props) => {
  /* props de stock */
   const {stock} = props;
  /* estado para valor del contador */
  const [quantity, setQuantity] = useState(1);
  /* funciones de incremento y decremento */
  const onIncrement =()=>{
     if (quantity < stock) {
      setQuantity((prevState) => prevState + 1);
    }
  }
  const onDecrement =()=>{
     if (quantity > 1) {
      setQuantity((prevState) => prevState - 1);
    }
  }
  /* estructura del contador */
  return (
    <>
      <button className="quantity-item-button" onClick={onDecrement} disabled={quantity <= 1}>
        -
      </button>
      <p className="quantity-input-count" >{quantity}</p>
      <button className="quantity-item-button" disabled={quantity >= stock} onClick={onIncrement}> + </button>
    </>
  );
}

export default ItemCount;