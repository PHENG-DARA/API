import { createContext,useState,useEffect, Children } from "react";
export const ProductsContext=createContext();
export const ProductProvider=({children})=>{
    const [products,setProducts]=useState([]);
    const url="https://fakestoreapi.com/products"
    useEffect (()=>{
        const getData =async()=>{
            const res=await fetch(url);
            const data=await res.json();
            console.log(data);
            setProducts(data);
        }
        getData();
    },[])
    return (
        <ProductsContext.Provider value={{products}}>
            {children}
        </ProductsContext.Provider>
    )
}
