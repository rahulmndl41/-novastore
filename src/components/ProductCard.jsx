import { useEffect, useState, useRef } from "react";

import productTemplate from "../templates/productTemplate";

import Loading from "./Loading";

function ProductCard({ onAddToCart }) {

  const [product, setProduct] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [wishlist, setWishlist] = useState(false);

  const [message, setMessage] = useState("");

  const productRef = useRef(null);


  // ======================================
  // FETCH PRODUCT FROM API
  // ======================================

  async function fetchProduct() {

    try {

      setLoading(true);

      setError("");

      setProduct(null);

      const response = await fetch(
        "https://dummyjson.com/products/1"
      );

      if (!response.ok) {

        throw new Error("Unable to fetch product information.");

      }

      const data = await response.json();

      if (!data || !data.id) {

        throw new Error("Invalid product data received.");

      }

      setProduct(data);

    }

    catch (err) {

      setError(err.message);

    }

    finally {

      setLoading(false);

    }

  }


  // Fetch product when component loads

  useEffect(() => {

    fetchProduct();

  }, []);


  // ======================================
  // HANDLE PRODUCT BUTTONS
  // ======================================

  useEffect(() => {

    const container = productRef.current;

    if (!container || !product) return;

    function handleClick(event) {

      const button = event.target.closest("[data-action]");

      if (!button) return;

      const action = button.dataset.action;

      if (action === "add-cart") {

        onAddToCart(product);

        setMessage("Product added to your cart!");

      }

      if (action === "wishlist") {

        setWishlist(previous => !previous);

        setMessage(
          wishlist
            ? "Removed from wishlist."
            : "Added to wishlist!"
        );

      }

    }

    container.addEventListener("click", handleClick);

    return () => {

      container.removeEventListener("click", handleClick);

    };

  }, [product, onAddToCart, wishlist]);


  // ======================================
  // LOADING STATE
  // ======================================

  if (loading) {

    return <Loading />;

  }


  // ======================================
  // ERROR STATE
  // ======================================

  if (error) {

    return (

      <div className="error-container">

        <h2>Something went wrong</h2>

        <p>{error}</p>

        <button onClick={fetchProduct}>
          Try Again
        </button>

      </div>

    );

  }


  // ======================================
  // PREVENT UNDEFINED DATA
  // ======================================

  if (!product) {

    return (

      <div className="error-container">
        <h2>Product not found</h2>
      </div>

    );

  }


  // ======================================
  // HANDLEBARS TEMPLATE RENDERING
  // ======================================

  const html = productTemplate(product);


  return (

    <section className="product-section" id="product">

      {message && (

        <div className="notification">
          {message}
        </div>

      )}

      <div
        ref={productRef}
        dangerouslySetInnerHTML={{ __html: html }}
      />

    </section>

  );

}

export default ProductCard;