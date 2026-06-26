import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import "./select.css";

const Selected = ({ handleAddToCart }) => {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);

  const fetchProduct = async () => {
    try {
      const response = await fetch(
        `https://fakestoreapi.com/products/${productId}`
      );

      if (!response.ok) {
        throw new Error(`Failed to fetch product with ID ${productId}`);
      }

      const data = await response.json();
      setProduct(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [productId]);

  if (!product) {
    return <div>Loading...</div>;
  }

  return (
    <div className="product-details">
      <h2>{product.title}</h2>
      <img src={product.image} alt={product.title} />
      <p>
        Price: <span> ${product.price}</span>
      </p>
      <p>
        Category: <span> {product.category}</span>
      </p>
      <p>
        Rating: <span> {product.rating.rate} / 5</span>
      </p>
      <p>
        reviews:<span> {product.rating.count} </span>{" "}
      </p>
      <p>
        <span className="desc">{product.description} </span>{" "}
      </p>
      <button
        onClick={() => handleAddToCart(product)}
        className="btn btn-primary">
        Add to Cart
      </button>
    </div>
  );
};

export default Selected;
