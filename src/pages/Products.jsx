import { useOutletContext } from "react-router-dom";
import ProductsSection from "../components/ProductsSection";

export default function Products() {
  const { addToCart } = useOutletContext();

  function UserClicked(product) {
    console.log("ADD TO CART:", product);

    addToCart(product);
  }

  return (
    <>
      <ProductsSection UserClicked={UserClicked} />
    </>
  );
}