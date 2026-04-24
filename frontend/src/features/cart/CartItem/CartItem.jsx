import CartContext from "../../../context/CartContext";
import "./CartItem.css";

const CartItem = ({ eachCartItem }) => {
  const { title, description, images, price } = eachCartItem;
  return (
    <div className="cartitem-main-container">
      <img src={images[0]} alt={title} style={{ width: "100px" }} />
      <div className="cartitem-content">
        <h1>{title}</h1>
        <p>{description}</p>
        <p>{price}</p>
      </div>
    </div>
  );
};

export default CartItem;
