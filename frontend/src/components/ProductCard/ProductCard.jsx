import "./ProductCard.css";

const ProductCard = ({ productsListItem }) => {
  const { title, description, images, price } = productsListItem;
  return (
    <div className="card-container">
      <img src={images?.[0]} alt={title} className="card-image" />
      <div className="card-content">
        <h1 className="card-head">{title}</h1>
        <p className="card-description">{description}</p>
        <p className="card-price">{price}</p>
      </div>
    </div>
  );
};

export default ProductCard;
