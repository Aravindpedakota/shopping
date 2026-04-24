import Loader from "../../components/Loader/Loader";
import useProducts from "../../hooks/useProducts";
import { Link } from "react-router-dom";
import ProductCard from "../../components/ProductCard/ProductCard";
import "./ProductDetails.css";

const ProductDetails = () => {
  const { productsList, isLoading } = useProducts();
  return isLoading ? (
    <Loader />
  ) : (
    <div className="product-catalog">
      <ul className="product-grid">
        {productsList.map((eachItem) => (
          <li key={eachItem.id}>
            <Link to={`/products/${eachItem.id}`} className="link-container">
              <ProductCard productsListItem={eachItem} />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
export default ProductDetails;
