import { Route, Routes } from 'react-router-dom'
import './App.css'
import './responsive.css'
import Home from './pages/Home'
import Products from './pages/Products'
import Layout from './pages/Layout'
import NotFound from './pages/NotFound'
import ProductsCategories from './pages/ProductsCategories'
import ProductDetails from './pages/ProductDetails'
import Cart from "./pages/Cart";
import Categories from './pages/Categories'

function App() {


  return (
    <Routes>
      <Route path='/' element={<Layout />}>  
        <Route path='/' element={<Home />}   />
        <Route path='/products' element={<Products />} />
        <Route path='/products/:id' element={<ProductDetails />} />
        <Route path='/categories' element={<Categories />} />
        <Route path='/prodcuts-category/:category' element={<ProductsCategories/>} />
        <Route path="/cart" element={<Cart />} />
        <Route path='*' element={<NotFound />}   />
      </Route>
    </Routes>
  ) 
}

export default App