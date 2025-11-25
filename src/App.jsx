import React from 'react'
import Header from './components/Header'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Footer from './components/Footer'
import { ProductProvider } from './Context/ProductContext'

const App = () => {
  return (
    <>
      <BrowserRouter>
      <ProductProvider>
        <Header/>
        <Routes>
          <Route path='/' element={<Home/>}/>
        </Routes>
        <Footer/>
        </ProductProvider>
      </BrowserRouter>
    </>
  )
}
export default App;
