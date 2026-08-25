import "./Home.css";


function Home() {
  return (
    <div className="home">

      {/* Navbar */}
      <nav className="navbar">

        <div className="logo">
            
          Book<span>MY</span>Style
        </div>

        <div className="nav-links">
          <a href="/">Home</a>
          <a href="/">Explore</a>
          <a href="/">Services</a>
          <a href="/">About</a>
        </div>

        <div className="nav-buttons">
          <a href="/login" className="login-btn">
            Login
          </a>

          <a href="/register" className="signup-btn">
            Get Started
          </a>
        </div>

      </nav>


      {/* Hero */}
      <section className="hero">

        <div className="hero-content">

          <p className="hero-small">
            BEAUTY & WELLNESS, SIMPLIFIED
          </p>

          <h1>
            Your STYLE.
            <br />
            Your SALON.
            <br />
            <span>Your TIME.</span>
          </h1>

          <p className="hero-description">
            Discover trusted salons, choose your favorite
            stylist and book your appointment in seconds.
          </p>

          {/* Search */}
          <div className="search-box">

            <div className="search-input">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search salon or service"
              />
            </div>

            <div className="location">
              📍 Chennai
            </div>

            <button>
              Search
            </button>

          </div>

        </div>

        <div className="hero-image">            

          <div className="hero-card">
            <span>⭐ 4.9</span>
            <p>Top Rated Salon</p>
          </div>

        </div>

      </section>


      {/* Categories */}
      <section className="categories">

        <div className="section-heading">
          <div>
            <p>EXPLORE</p>
            <h2>Popular Services</h2>
          </div>

          <a href="/">View all →</a>
        </div>


        <div className="category-grid">

          <div className="category-card">
            <div className="category-icon">✂️</div>
            <h3>Haircut</h3>
            <p>120+ salons</p>
          </div>

          <div className="category-card">
            <div className="category-icon">💇</div>
            <h3>Hair Color</h3>
            <p>80+ salons</p>
          </div>

          <div className="category-card">
            <div className="category-icon">✨</div>
            <h3>Facial</h3>
            <p>95+ salons</p>
          </div>

          <div className="category-card">
            <div className="category-icon">🧖</div>
            <h3>Spa</h3>
            <p>60+ salons</p>
          </div>

          <div className="category-card">
            <div className="category-icon">💅</div>
            <h3>Nails</h3>
            <p>45+ salons</p>
          </div>

        </div>

      </section>


      {/* Featured Salons */}
      <section className="featured">

        <div className="section-heading">
          <div>
            <p>DISCOVER</p>
            <h2>Featured Salons</h2>
          </div>

          <a href="/salons">View all →</a>
        </div>


        <div className="salon-grid">

          <div className="salon-card">

            <div className="salon-image salon-one">
              <span>⭐ 4.8</span>
            </div>

            <div className="salon-info">
              <h3>Glow Studio</h3>
              <p>📍 Anna Nagar, Chennai</p>
              <p className="price">
                Hair • Beauty • Spa
              </p>
            </div>

          </div>


          <div className="salon-card">

            <div className="salon-image salon-two">
              <span>⭐ 4.9</span>
            </div>

            <div className="salon-info">
              <h3>Blush & Bloom</h3>
              <p>📍 Adyar, Chennai</p>
              <p className="price">
                Hair • Makeup • Nails
              </p>
            </div>

          </div>


          <div className="salon-card">

            <div className="salon-image salon-three">
              <span>⭐ 4.7</span>
            </div>

            <div className="salon-info">
              <h3>The Style Room</h3>
              <p>📍 T. Nagar, Chennai</p>
              <p className="price">
                Hair • Spa • Facial
              </p>
            </div>

          </div>

        </div>

      </section>


      {/* CTA */}
      <section className="cta">

        <div>
          <p>FOR SALON OWNERS</p>

          <h2>
            Grow your salon
            <br />
            with GlowBook.
          </h2>

          <p>
            Manage appointments, staff and services
            all in one place.
          </p>

          <button>
            List Your Salon →
          </button>
        </div>

      </section>


      {/* Footer */}
      <footer>

        <div className="footer-logo">
          Glow<span>Book</span>
        </div>

        <p>
          Your style. Your salon. Your time.
        </p>

        <p className="copyright">
          © 2026 BookMyStyle. All rights reserved.
        </p>

      </footer>

    </div>
  );
}

export default Home;