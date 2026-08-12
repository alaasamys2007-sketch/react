import { useEffect, useState } from "react";
import { useParams, useOutletContext } from "react-router-dom";
import "./ProductDetails.css";

export default function ProductDetails() {
  const { id } = useParams();
  const { setCouter } = useOutletContext();
 const { addToCart } = useOutletContext();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, [id]);

  function UserClicked() {
  addToCart(product);
}

  if (!product) {
    return <h2>Loading...</h2>;
  }

  return (
    <section className="product-details">
      <div className="product-details-image">
        <img
          src={product.images[0]}
          alt={product.title}
        />
      </div>

      <div className="product-details-info">
        <h1>{product.title}</h1>

        <p className="description">
          {product.description}
        </p>

        <p>
          <strong>Price:</strong> ${product.price}
        </p>

        <p>
          <strong>Category:</strong> {product.category}
        </p>

        <p>
          <strong>Rating:</strong> ⭐ {product.rating}
        </p>

        <button onClick={UserClicked} className="details-btn">
          Add to cart 🛒
        </button>
      </div>
    </section>
  );
}