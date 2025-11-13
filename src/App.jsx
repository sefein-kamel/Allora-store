import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import { Suspense, lazy } from "react";
// import ProductsList from "./pages/ProductsList";
// import ProductDetails from "./pages/ProductDetails";
// import CartPage from "./pages/Cart";
// import NotFound from "./pages/NotFound";
import ContactForm from "./pages/ContactUs";
import Register from "./pages/Register";

// Lazy Loading Pages
const ProductsList = lazy(() => import("./pages/ProductsList"));
const ProductDetails = lazy(() => import("./pages/ProductDetails"));
const CartPage = lazy(() => import("./pages/Cart"));
const NotFound = lazy(() => import("./pages/NotFound"));

import './App.css';

function App() {
  
  return (
    <BrowserRouter>
        <Navbar />
        <Suspense fallback={<p className="text-center mt-5">Loading...</p>}>
          <Routes>
            <Route path="/" element={<ProductsList />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/contact" element={<ContactForm />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
    </BrowserRouter>
  );
}

export default App;