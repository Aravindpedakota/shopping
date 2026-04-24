import "./ProductCard.css";

const ProductCard = ({ productsListItem }) => {
  const { title, description, images, price } = productsListItem;
  return (
    <div className="card-container">
      <h1 className="card-head">{title}</h1>
      <p className="card-description">{description}</p>
      <img src={images?.[0]} alt={title} className="card-image" />
      <p className="card-price">{price}</p>
    </div>
  );
};

export default ProductCard;
