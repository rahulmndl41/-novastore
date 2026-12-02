import { useState } from "react";

import Header from "./components/Header";

import ProductCard from "./components/ProductCard";

import Footer from "./components/Footer";

import "./App.css";


function App() {

  const [cartCount, setCartCount] = useState(0);


  // Add product to cart

  function handleAddToCart(product) {

    setCartCount(previous => previous + 1);

    console.log("Product added to cart:", product);

  }


  return (

    <div className="website-container">

      {/* HEADER */}

      <Header cartCount={cartCount} />


      {/* MAIN CONTENT */}

      <main>

        <div className="announcement-bar">

          Free shipping information available on product details

        </div>


        <div className="page-container">

          <div className="page-heading">

            <span className="eyebrow">
              DISCOVER OUR COLLECTION
            </span>

            <h1>
              Product Details
            </h1>

            <p>
              Explore product information, pricing and specifications.
            </p>

          </div>


          {/* PRODUCT COMPONENT */}

          <ProductCard onAddToCart={handleAddToCart} />

        </div>

      </main>


      {/* FOOTER */}

      <Footer />

    </div>

  );

}

export default App;