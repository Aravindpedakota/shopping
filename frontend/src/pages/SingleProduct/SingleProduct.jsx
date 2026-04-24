import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import CartContext from "../../context/CartContext";
import Loader from "../../components/Loader/Loader";

import "./SingleProduct.css";

const SingleProduct = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getSingleProduct = async () => {
      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        const data = await response.json();

        if (response.ok) {
          setProduct(data);
        } else {
          console.error("API Error: Product not found");
        }
      } catch (error) {
        console.error("Failed to fetch single Product:", error);
      } finally {
        setIsLoading(false);
      }
    };

    getSingleProduct();
  }, [id]);
  if (isLoading) return <Loader />;
  if (!product) return <h2>Product not found</h2>;
  return (
    <CartContext.Consumer>
      {(value) => {
        const { addCartItem } = value;
        const onclickAddTodoCart = () => {
          addCartItem({ ...product });
        };
        return (
          <div className="single-product-page">
            <div className="product-image-section">
              <img
                src={product.images[0]}
                alt={product.title}
                className="main-image"
              />
            </div>

            <div className="product-info-section">
              <h1 className="product-title">{product.title}</h1>
              <p className="product-brand">Brand: {product.brand}</p>
              <p className="product-description">{product.description}</p>

              <div className="purchase-area">
                <h2 className="product-price">${product.price}</h2>
                <button
                  className="add-to-cart-btn large"
                  onClick={onclickAddTodoCart}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        );
      }}
    </CartContext.Consumer>
  );
};

export default SingleProduct;
