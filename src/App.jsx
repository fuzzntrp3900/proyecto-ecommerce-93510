import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Layout from './components/common/Layout'
import ItemDetailContainer from './components/itemDetail/ItemDetailContainer'
import ItemListContainer from './components/ItemListContainer'
import Navbar from './components/navigation/Navbar'
import Error from './components/Error'
import Footer from './Footer'

function App() {


  return (
    <div className="App min-vh-100 d-flex flex-column">
     {/* Contenedor de rutas */}
      <BrowserRouter>
      {/* Barra de navegación */}
        <Navbar/>
        {/* agrupador de rutas */}
        <Layout>
          <Routes>
            <Route path="/" element={<ItemListContainer greeting="¡Bienvenidos a nuestra tienda!" />} />
            <Route path="/category/:cat" element={<ItemListContainer />} />
            <Route path="/item/:id" element={<ItemDetailContainer />} />
            {/* ruta para manejar errores 404 */}
            <Route path="*" element={<Error/>} />
          </Routes>
        </Layout>
        {/* Pie de página */}
        <Footer />
      </BrowserRouter>
    </div>
  )
}

export default App
