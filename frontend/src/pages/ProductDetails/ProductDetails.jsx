import Loader from "../../components/Loader/Loader";
import useProducts from "../../hooks/useProducts";
import { Link } from "react-router-dom";
import ProductCard from "../../components/ProductCard/ProductCard";
import { FiSearch } from "react-icons/fi";
import "./ProductDetails.css";
import { useState } from "react";

const ProductDetails = () => {
  const [searchInput, setInput] = useState("");
  const { productsList, isLoading } = useProducts();
  const onChangeSearchInput = (event) => {
    setInput(event.target.value);
  };

  const filteredProducts = (productsList || []).filter((product) =>
    product.title.toLowerCase().includes(searchInput.trim().toLowerCase()),
  );
  return isLoading ? (
    <Loader />
  ) : (
    <div className="product-catalog">
      <div className="search-bar">
        <FiSearch className="search-icon" />
        <input
          type="search"
          placeholder="Search products"
          onChange={onChangeSearchInput}
          value={searchInput}
        />
      </div>
      <ul className="product-grid">
        {filteredProducts.map((eachItem) => (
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
