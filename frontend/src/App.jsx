import { BrowserRouter as Router } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import CartContext from "./context/CartContext";
import { useState } from "react";

const App = () => {
  const [cartList, setCartList] = useState([]);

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
