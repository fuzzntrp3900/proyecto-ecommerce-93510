import { Navigate, useLocation } from "react-router-dom"
import { AuthContext } from "../../context/AuthContext"
import { useContext } from "react"
const ProtectedRoute = ({children}) => {

const {user, loading}= useContext(AuthContext);

const location= useLocation();


if(loading){
    <div className="w-100 d-flex flex-column align-items-center justify-content-center my-5">
      <div className="spinner-border text-primary" role="status" />
      <p className="mt-2">Cargando productos...</p>
    </div>;
}

if(!user){
    return <Navigate to='/login' state={{from: location.pathname}} replace/>
}
  return children
  
}

export default ProtectedRoute