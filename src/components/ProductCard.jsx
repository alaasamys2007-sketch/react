import { Link } from "react-router-dom";

function ProductCard({
  name = "Unknown Title",
  price = "$999",
  UserClicked,
  image,
  id,
  product
}) {
  const salePrice = (price * 0.99).toFixed(2);

  return (
    <article className="product-card">

      <Link to={`/products/${id}`}>
        <img src={image} alt="product image" />
      </Link>

      <h3>{name}</h3>

      <p>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Laboriosam
        sint mollitia vero eos voluptate
      </p>

      <p>salePrice: ${salePrice}</p>

      <del>Price: ${price}</del>

      <button
        onClick={() => {
          console.log("BUTTON CLICKED");
           console.log("UserClicked:", UserClicked);
          console.log("Product:", product);
           UserClicked(product);
          }}
        className="btn"
      >
        Add to cart 🛒
      </button>

    </article>
  );
}

export default ProductCard;