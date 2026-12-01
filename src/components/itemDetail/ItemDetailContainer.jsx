import './ItemDetailContainer.css';
import { useProduct } from '../../hooks/useProduct';
import ItemDetail from './ItemDetail';
import { useParams } from 'react-router-dom';

const ItemDetailContainer = () => {
  /* accedemos al id del producto con el hook useParams */
    const {id} = useParams();
    /* implementacion stock personalizado para filtrar producto por id */
    const {data, loading, error} = useProduct(id);
  return (
    <div className="item-detail-container w-100 d-flex flex-column align-items-center">
      {loading && <p>Cargando producto...</p>}
      {error && <p className="text-center text-danger fw-bold">{error}</p>}
      {/* le pasamos por props el producto al componente detalle */}
      {!loading && !error && <ItemDetail product={data} />}
    </div>
  );
}

export default ItemDetailContainer;