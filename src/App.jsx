import './App.css'
import Layout from './components/common/Layout'
import ItemDetailContainer from './components/itemDetail/ItemDetailContainer'
import ItemListContainer from './components/ItemListContainer'
import Navbar from './components/Navbar'

function App() {


  return (
    <div className="App min-vh-100 d-flex flex-column">
      <Navbar/>
      {/* <ItemListContainer greeting="¡Bienvenidos a nuestra tienda!"/> */}
      <Layout>
        <ItemDetailContainer/>
      </Layout>
    </div>
  )
}

export default App
