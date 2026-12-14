import { createContext, useEffect, useState } from "react";
import { auth } from "../service/firebase";
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
//contexto
export const AuthContext = createContext();

//proveedor

export const AuthProvider = ({children})=> {
    const [user, setUser]= useState(null)
    const [loading, setLoading]= useState(true)


//funcionalidades: registro, login, logout

const register = (email, password)=> {
    return createUserWithEmailAndPassword(auth, email, password)
}


const login = (email, password)=>{
    return signInWithEmailAndPassword(auth, email, password)
}

const logout = ()=> {
    return signOut(auth)
}

useEffect(()=> {
    const unsubscribe = onAuthStateChanged(
        auth,
        (currentUser)=> {
            setUser(currentUser)
            setLoading(false)
        }
    )

    return () => unsubscribe()
},[])

    return(
            <AuthContext.Provider value={{user, loading, register, login, logout}}>
                {children}
            </AuthContext.Provider>
    )
}