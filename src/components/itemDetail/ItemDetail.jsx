import  { useContext, useState } from "react";
import "./ItemDetail.css";
import ItemCount from "../common/ItemCount";
import { CartContext } from "../../context/CartContext";
const ItemDetail = (props) => {
    /*destructuring de props */
  const { product } = props;
  /*estado para listado de imagenes */
  const [selectedImage, setSelectedImage] = useState(0);
  /* consumimos el contexto del carrito */
  const {addItem} = useContext(CartContext);
  /* funcion para agregar al carrito */
  const addToCart = (count) => {
        const newProduct = {...product, quantity: count};
        /* agregamos el producto al carrito */
        addItem(newProduct);
        
    };
  return (
    <section className="align-center single-product">
      <div className="align-center">
        <div className="single-product-thumbnails">
          {product.thumbnails.map((image, index) => (
            <img
            key={`${image}-${index}`}
              src={image}
              alt={product.name}
              className={selectedImage === index ? "selected-image" : ""}
              onClick={() => setSelectedImage(index)}
            />
          ))}
        </div>
        <img
          src={product.thumbnails?.[selectedImage] || product?.img}
          alt={product.title}
          className="single-product-display"
        />
      </div>
      <div className="single-product-details d-flex flex-column justify-content-between">

        <div className="border-bottom pb-3 mb-3">
          <h1 className="single-product-title mb-2">{product.name}</h1>
        </div>
        <div className="d-flex flex-column flex-grow-1 justify-content-between">
          <span className="single-product-category align-self-start">
            {product.category}
          </span>
          <p className="single-product-description">{product.description}</p>
          <div>
            <p className="single-product-price fs-4  fw-normal mb-2">
              <strong className="fw-bold text-dark fs-5 me-2">Price:</strong>${" "}
              {Number(product.price).toFixed(2)}
            </p>

            {/* stock disponible */}
            <p className="product-stock mb-3">
              <strong className="fw-bold text-dark me-2">
                Stock disponible:
              </strong>
              <span className="badge bg-success-subtle text-success border border-success-subtle px-3 py-2 fs-6 fw-normal">
                {product.stock} unidades
              </span>
            </p>
            <h2 className="quantity-title">Quantity:</h2>
            <div className="d-flex align-items-center justify-content-center w-100  quantity-input">
                {/* contador unidades */}
              <ItemCount stock={product.stock} addToCart={addToCart} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ItemDetail;
