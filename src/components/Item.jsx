import { Link } from "react-router-dom";
import "./Item.css";

function Item(props) {
  const { name, price, img } = props.product;

  
  return (
    <div className="col">
      <div className="item card h-100 d-flex flex-column">
        <div className="card-title">{name}</div>
        <div className="card-body d-flex flex-column">
          <img className="img-fluid" src={img} alt={name} />
          <div className="d-flex flex-column  gap-2 mt-auto">
            <span className="price">precio:${price}</span>
            {/* cambio boton agregar por un Link para navegar al detalle del producto */}
            <Link className="btn btn-add-to-cart" to={`/item/${props.product.id}`}>
              Ver Detalle
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Item;
