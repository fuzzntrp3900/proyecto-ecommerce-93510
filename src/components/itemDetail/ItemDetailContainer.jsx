import './ItemDetailContainer.css';
import { useProduct } from '../../hooks/useProduct';
import ItemDetail from './ItemDetail';

const ItemDetailContainer = () => {
    /* implementacion stock personalizado para filtrar producto por id */
    const {data, loading, error} = useProduct("02");
  return (
    <div className="item-detail-container">
      {loading && <p>Cargando producto...</p>}
      {error && <p className="text-center text-danger fw-bold">{error}</p>}
      {/* le pasamos por props el producto al componente detalle */}
      {!loading && !error && <ItemDetail product={data} />}
    </div>
  );
}

export default ItemDetailContainer;