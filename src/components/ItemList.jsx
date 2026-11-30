import "./ItemList.css";
import Item from "./Item";

function ItemList(props) {
  /*aplicando object destructuring */
  const { products, loading, error } = props;

  // estado carga
  if (loading) {
    return (
      <div className="w-100 d-flex flex-column align-items-center justify-content-center my-5">
        <div className="spinner-border text-primary" role="status" />
        <p className="mt-2">Cargando productos...</p>
      </div>
    );
  }

  // estado de error
  if (error) {
    return (
      <div className="w-100 text-center my-5 text-danger">
        <p>Hubo un problema al cargar los productos.</p>
      </div>
    );
  }

  // listado vacío
  if (products.length === 0) {
    return (
      <div className="w-100 text-center my-5">
        <p>No hay productos disponibles.</p>
      </div>
    );
  }

  // productos cargados
  return (
    <div className="item-list row w-100 row-cols-1 row-cols-md-3 row-cols-lg-5 g-4 justify-content-center">
      {products.map((product) => (
        <Item key={product.id} product={product} />
      ))}
    </div>
  );
}
export default ItemList;
