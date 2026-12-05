import { useState } from "react"

export function useLocalStorage(key, inicial) {
    const [ storedValue, setStoredValue ] = useState(() => {
        try {
            const valorInicial = localStorage.getItem(key)
            return valorInicial? JSON.parse(valorInicial) : inicial
        }
        catch(error) {
            console.error(error)
            return inicial
        }
    })

    const setValue = value => {
        const valueToStorage = value instanceof Function ? value(storedValue) : value
        setStoredValue(valueToStorage)
        localStorage.setItem(key, JSON.stringify(valueToStorage))
    }

    return [storedValue, setValue]
}