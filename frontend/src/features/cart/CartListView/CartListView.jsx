import CartContext from "../../../context/CartContext";
import cartImage from "../../../assets/images/cart.png";
import CartItem from "../CartItem/CartItem";

import "./CartListView.css";

const CartListView = () => (
  <CartContext.Consumer>
    {(value) => {
      const { cartList } = value;
      if (cartList.length === 0) {
        return (
          <div>
            <p>your cart is empty</p>
            <img src={cartImage} alt="cart empty" className="cartimg" />
          </div>
        );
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
