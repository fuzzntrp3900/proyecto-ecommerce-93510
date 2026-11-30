import "./Item.css";

function Item(props) {
  const { name, price, img } = props.product;

  const addToCart = () => {
    alert(`Agregando ${name} al carrito`);
  };
  return (
    <div className="col">
      <div className="item card h-100 d-flex flex-column">
        <div className="card-title">{name}</div>
        <div className="card-body d-flex flex-column">
          <img className="img-fluid" src={img} alt={name} />
          <div className="d-flex flex-column  gap-2 mt-auto">
            <span className="price">precio:${price}</span>
            <button className="btn btn-add-to-cart" onClick={addToCart}>
              Agregar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Item;
