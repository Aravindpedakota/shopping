import { useState, useEffect } from "react";

const useProducts = () => {
  const [isLoading, setLoading] = useState(true);
  const [productsList, setProductsList] = useState([]);

  useEffect(() => {
    const getProductsData = async () => {
      const url = "https://dummyjson.com/products?limit=200";
      try {
        const response = await fetch(url);
        const data = await response.json();
        console.log(response);
        if (response.ok) {
          const simplifiedProducts = data.products.map(
            ({ id, title, description, images, price }) => ({
              id,
              title,
              description,
              images,
              price,
            }),
          );
          setProductsList(simplifiedProducts);
        } else {
          console.error("API Error:", response.status);
        }
      } catch (error) {
        console.error("failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };
    getProductsData();
  }, []);
  return { productsList, isLoading };
};

export default useProducts;
