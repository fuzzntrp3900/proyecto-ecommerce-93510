import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Layout from './components/common/Layout'
import ItemDetailContainer from './components/itemDetail/ItemDetailContainer'
import ItemListContainer from './components/ItemListContainer'
import Navbar from './components/navigation/Navbar'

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
          </Routes>
        </Layout>
      </BrowserRouter>
    </div>
  )
}

export default App
