import axios from "axios";
import { useEffect, useState } from "react";
import { Header } from "../../components/Header";
import "./HomePage.css";
import { ProductsGrid } from "./ProductsGrid";

export function HomePage( {cart, loadCart} ) {

    const [products, setProducts] = useState([]);

    useEffect(()=> {
      const getHomeData = async () => {
        const response = await axios.get("/api/products");
        setProducts(response.data)
        }

      getHomeData();
    }, []);

  return (
    <>
      <title>Amockzon.com. Spend less. Enjoy more.</title>
      <Header cart={cart}/>
      <div className="home-page">
        <div className="banner">
          <img src="/images/banner.jpg" alt="" className="responsive-banner" />
          <div className="banner-text">
            <p className="banner-subtitle">Best deals are here!</p>
            <h1 className="banner-title">
              Everything you need,<br />
              delivered to your door.
            </h1>
          </div>
        </div>
        {/* <div class="fixed-background-banner"></div> */}
        <ProductsGrid products={products} loadCart={loadCart}/>
      </div>
    </>
  );
}
