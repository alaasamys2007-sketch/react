import { Link } from "react-router-dom";

function CategoriesSection() {
  return (
    <section className="categories">
      <div className="section-title">
        <h2>Shop by Category</h2>
        <p>Choose what you are looking for</p>
      </div>

      <div className="category-list">

        <Link
          to="/prodcuts-category/mens-shirts"
          className="category-card"
        >
          <div className="category-icon">👕</div>
          <h3>Fashion</h3>
          <p>Clothes & accessories</p>
        </Link>

        <Link
          to="/prodcuts-category/laptops"
          className="category-card"
        >
          <div className="category-icon">💻</div>
          <h3>Electronics</h3>
          <p>Useful tech products</p>
        </Link>

        <Link
          to="/prodcuts-category/home-decoration"
          className="category-card"
        >
          <div className="category-icon">🏠</div>
          <h3>Home</h3>
          <p>Things for your home</p>
        </Link>

        <Link
          to="/prodcuts-category/beauty"
          className="category-card"
        >
          <div className="category-icon">🧴</div>
          <h3>Beauty</h3>
          <p>Care & beauty products</p>
        </Link>

      </div>
    </section>
  );
}

export default CategoriesSection;