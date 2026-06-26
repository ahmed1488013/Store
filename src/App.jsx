import { useState } from "react";
import NavBar from "./Navbar/Navbar";
import Mycarproduct from "./MyCard/Mycarproduct";
import { Route, Routes } from "react-router-dom";
import Homepage from "./Homepage";
import Selected from "./select/Selected";
import Shop from "./shop/Shop";
import Footer from "./Footer/Footer";
import ScrollToTopButton from "./scroll/scroll";

const App = () => {
  const [count, setCount] = useState(null);
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (product) => {
    setCount(count + 1);
    setCartItems([...cartItems, product]);
  };

  const handleClearCart = () => {
    setCartItems([]);
    setCount(null);
  };

  return (
    <div>
      <NavBar count={count} />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/card" element={<Mycarproduct cartItems={cartItems} />} />
        <Route
          path="/products/:productId"
          element={<Selected handleAddToCart={handleAddToCart} />}
        />
        <Route
          path="/shop"
          element={
            <Shop cartItems={cartItems} handleClearCart={handleClearCart} />
          }
        />
      </Routes>
      <ScrollToTopButton/>
      <Footer />
    </div>
  );
};

export default App;
