import { useOutletContext } from "react-router-dom";

function Cart() {
  const { cart, removeFromCart } = useOutletContext();

  return (
    <section>
      <h2 className="center-title">My Cart</h2>

      {cart.length === 0 ? (
        <h3>Your cart is empty</h3>
      ) : (
        <div className="products-continer">
          {cart.map((product) => (
            <article className="product-card" key={product.id}>

              <img
                src={product.images[0]}
                alt={product.title}
              />

              <h3>{product.title}</h3>

              <p>Price: ${product.price}</p>

              <button
                onClick={() => removeFromCart(product.id)}
                className="btn"
              >
                Remove ❌
              </button>

            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default Cart;