import { useState } from 'react'
import './ItemCount.css';
const ItemCount = (props) => {
  /* props de stock */
   const {stock, addToCart} = props;
  /* estado para valor del contador */
  const [quantity, setQuantity] = useState(0);
  /* funciones de incremento y decremento */
  const onIncrement =()=>{
     if (quantity < stock) {
      setQuantity((prevState) => prevState + 1);
    }
  }
  const onDecrement =()=>{
     if (quantity > 0) {
      setQuantity((prevState) => prevState - 1);
    }
  }
  /* al agregar al carrito, reseteamos el contador */
  const handleAddToCart = () => {
    addToCart(quantity);
    setQuantity(0);
  }
  /* estructura del contador */
  return (
    <div className="d-flex flex-column justify-content-center w-100  quantity-input">
      <div className="d-flex justify-content-left align-items-center">
         <button className="quantity-item-button" onClick={onDecrement} disabled={quantity < 1}>
        -
      </button>
      <p className="quantity-input-count" >{quantity}</p>
      <button className="quantity-item-button" disabled={quantity >= stock} onClick={onIncrement}> + </button>
      </div>
      <div className="d-flex justify-content-left mt-3">
              <button className="search-button add-cart" disabled={stock === 0 || quantity === 0}
        onClick={handleAddToCart}>Add to Cart</button>
      </div>
    </div>
  );
}

export default ItemCount;