import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Layout from './components/common/Layout'
import ItemDetailContainer from './components/itemDetail/ItemDetailContainer'
import ItemListContainer from './components/ItemListContainer'
import Navbar from './components/navigation/Navbar'
import Error from './components/Error'
import Footer from './components/footer/Footer'
import { CartProvider } from './context/CartContext'
import Cart from './components/cart/Cart'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/checkout/ProtectedRoute'
import Checkout from './components/checkout/Checkout'
import Login from './components/auth/Login'
import Register from './components/auth/Register'

function App() {


  return (
    <div className="App min-vh-100 d-flex flex-column">
      <AuthProvider>
     {/* Contenedor de rutas */}
      <BrowserRouter>
      {/* el proveedor del contexto envuelve los componentes que necesitan acceder al estado del carrito */}
      <CartProvider>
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
            <Route path="/cart" element={<Cart/>} />
             <Route path='/checkout' element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
             <Route path='/login' element={<Login/>}/>
            <Route path='/register' element={<Register/>}/>
          </Routes>
        </Layout>
        {/* Pie de página */}
        <Footer />
      </CartProvider>
      
      </BrowserRouter>
      </AuthProvider>
    </div>
  )
}

export default App
