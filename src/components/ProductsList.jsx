import ProductCard from "./ProductCard";

export default function ProductsList({ products, UserClicked }) {

  function productObjToJSX(product) {
    const { title, price, category, id, rating, images } = product;

    return (
      <ProductCard
        key={id}
        id={id}
        product={product}
        name={title}
        price={price}
        category={category}
        rating={rating}
        UserClicked={UserClicked}
        image={images[0]}
      />
    );
  }

  return (
    <div className="products-continer">
      {products.length === 0 ? (
        <h2 className="center-title">Products is Empty</h2>
      ) : (
        products.map(productObjToJSX)
      )}
    </div>
  );
}