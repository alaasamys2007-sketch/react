import { useParams, useOutletContext } from "react-router-dom";
import { useEffect, useState } from "react";
import ProductsList from "../components/ProductsList";

export default function ProductsCategories() {
  const [prodcuts, setProdcuts] = useState([]);

  const { category } = useParams();

  const { addToCart } = useOutletContext();

  function UserClicked(product) {
    console.log("ADD TO CART:", product);

    addToCart(product);
  }

  useEffect(() => {
    fetch(`https://dummyjson.com/products/category/${category}`)
      .then((res) => res.json())
      .then((data) => setProdcuts(data.products));
  }, [category]);

  return (
    <div>
      <h2 className="center-title">
        Prodcut from category : {category}
      </h2>

      <ProductsList
        products={prodcuts}
        UserClicked={UserClicked}
      />
    </div>
  );
}