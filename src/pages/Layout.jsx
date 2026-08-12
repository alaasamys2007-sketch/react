import { useState } from "react";
import Header from "../components/Header";
import { Outlet } from "react-router-dom";

export default function Layout() {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");

    return savedCart ? JSON.parse(savedCart) : [];
  });

  const storeName = "🛒 MINI MARKET";

  function addToCart(product) {
    setCart((prevCart) => {
      const newCart = [...prevCart, product];

      localStorage.setItem("cart", JSON.stringify(newCart));

      return newCart;
    });
  }

  function removeFromCart(productId) {
  setCart((prevCart) => {
    const newCart = prevCart.filter(
      (product) => product.id !== productId
    );

    localStorage.setItem("cart", JSON.stringify(newCart));

    return newCart;
  });
}

  return (
    <>
      <Header
        storeName={storeName}
        couter={cart.length}
      />

      <main>
        <Outlet context={{ addToCart, cart ,removeFromCart }} />
      </main>
    </>
  );
}