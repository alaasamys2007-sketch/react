import Hero from "../components/Hero";
import CategoriesSection from "../components/CategoriesSection";
import ProductsSection from "../components/ProductsSection";
import { useOutletContext } from "react-router-dom";

export default function Home() {
  const { addToCart } = useOutletContext();

  function UserClicked(product) {
    console.log("ADD TO CART FROM HOME:", product);

    addToCart(product);
  }

  return (
    <>
      <Hero />

      <CategoriesSection />

      <ProductsSection UserClicked={UserClicked} />
    </>
  );
}