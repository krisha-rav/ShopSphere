
function Hero() {
  return (
    <div className="hero">

      <div className="hero-content">
        <p className="hero-small">WELCOME TO SHOPSPHERE</p>

        <h1>
          Everything You Need,
          <br />
          All in One Place.
        </h1>

        <p>
          Discover amazing products and enjoy
          shopping with ShopSphere.
        </p>

        <a href="#products" className="shop-btn">
          Shop Now →
        </a>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=700"
          alt="Shopping collection"
        />
      </div>

    </div>
  );
}

export default Hero;
