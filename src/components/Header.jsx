import {
  ShoppingBag,
  Search,
  Menu
} from "lucide-react";

function Header({ cartCount }) {

  return (

    <header className="main-header">

      <div className="header-container">

        <div className="logo">
          <ShoppingBag size={27} />

          <span>
            NOVA<span className="logo-highlight">STORE</span>
          </span>
        </div>


        <nav className="desktop-navigation">

          <a href="#home">Home</a>
          <a href="#product">Shop</a>
          <a href="#categories">Categories</a>
          <a href="#about">About Us</a>

        </nav>


        <div className="header-actions">

          <button className="icon-button" aria-label="Search">
            <Search size={21} />
          </button>

          <button className="cart-button" aria-label="Shopping cart">

            <ShoppingBag size={21} />

            <span>Cart</span>

            <span className="cart-count">
              {cartCount}
            </span>

          </button>

          <button className="mobile-menu" aria-label="Menu">
            <Menu size={23} />
          </button>

        </div>

      </div>

    </header>

  );

}

export default Header;