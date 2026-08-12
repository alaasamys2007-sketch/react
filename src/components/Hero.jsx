function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <p className="small-title">WELCOME TO MINI MARKET</p>

        <h1>
          SHOP SMART,
          <br />
          LIVE BETTER.
        </h1>

        <p>
          Find your favorite products and everyday essentials
          at simple and affordable prices.
        </p>

        <button className="hero-btn">
          Start Shopping
        </button>
      </div>

      <div className="hero-image">
        <img
          src="src\assets\unnamed.png"
          alt="Shopping products"
        />
      </div>
    </section>
  );
}

export default Hero;