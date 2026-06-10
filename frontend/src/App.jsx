import { BrowserRouter as Router } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import CartContext from "./context/CartContext";
import { useState, useEffect } from "react";

const App = () => {
  const [cartList, setCartList] = useState(() => {
    try {
      const storedCart = localStorage.getItem("cartList");
      return storedCart ? JSON.parse(storedCart) : [];
    } catch (error) {
      console.error("Failed to load cart from localStorage:", error);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("cartList", JSON.stringify(cartList));
    } catch (error) {
      console.error("Failed to save cart to localStorage:", error);
    }
  }, [cartList]);

  return (
    <Router>
      <CartContext.Provider
        value={{
          cartList,
          addCartItem: (item) => setCartList((prev) => [...prev, item]),
        }}
      >
        <div className="app-container">
          <Navbar />
          <main>
            <AppRoutes />
          </main>
          <Footer />
        </div>
      </CartContext.Provider>
    </Router>
  );
};

export default App;
