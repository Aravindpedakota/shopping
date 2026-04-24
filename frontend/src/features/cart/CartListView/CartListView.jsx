import CartContext from "../../../context/CartContext";
import CartItem from "../CartItem/CartItem";

import "./CartListView.css";

const CartListView = () => (
  <CartContext.Consumer>
    {(value) => {
      const { cartList } = value;
      if (cartList.length === 0) {
        return <p>your cart is empty</p>;
      }
      return (
        <div className="cartlist-container">
          {
            <ul className="cartitem-container">
              {cartList.map((eachCartItem) => (
                <CartItem key={eachCartItem.id} eachCartItem={eachCartItem} />
              ))}
            </ul>
          }
        </div>
      );
    }}
  </CartContext.Consumer>
);

export default CartListView;
