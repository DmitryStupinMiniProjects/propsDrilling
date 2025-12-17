import {createContext, useContext, useState} from "react";

export const PurchaseContext = createContext({})

export const PurchaseProvider = ({ children }) => {
  const [purchased, setPurchased] = useState([])

  const buyProduct = (product) => {
    setPurchased((prev) => [...prev, product])
  }

  return (
    <PurchaseContext.Provider
      value={{
        purchased,
        buyProduct
      }}
    >
      {children}
    </PurchaseContext.Provider>
  )
}