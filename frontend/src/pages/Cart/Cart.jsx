import CartListView from "../../features/cart/CartListView/CartListView";
import "./Cart.css";

const Cart = () => (
  <div className="cart-container">
    <h1 className="cart-head">My Cart</h1>
    <div className="cartlistview-scroll">
      <CartListView />
    </div>
  </div>
);

export default Cart;
