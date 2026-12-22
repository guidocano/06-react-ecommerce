import axios from "axios";
import dayjs from "dayjs";
import { useState, Fragment, useRef } from "react";

export default function Order({ loadCart, orderProduct }) {

  const[showAdded, setShowAdded] = useState(false);
  const addedTimeoutRef = useRef(null);

  const addToCart = async (productId) => {
      await axios.post("/api/cart-items", {
        productId: productId,
        quantity: 1
      });
      setShowAdded(true);
      clearTimeout(addedTimeoutRef.current);
      addedTimeoutRef.current = setTimeout(() => {
        setShowAdded(false);
      }, 2000);
      await loadCart();
    };

  return (
    <Fragment>
      <div className="product-image-container">
        <img src={orderProduct.product.image} />
      </div>

      <div className="product-details">
        <div className="product-name">
          {orderProduct.product.name}
        </div>
        <div className="product-delivery-date">
          Arriving on: {dayjs(orderProduct.product.estimatedDeliveryTimeMs).format("MMMM D")}
        </div>
        <div className="product-quantity">Quantity: {orderProduct.quantity}</div>
        <button 
          className="buy-again-button button-primary"
          onClick={() => addToCart(orderProduct.product.id)}
        >
          <img
            className="buy-again-icon"
            src="images/icons/buy-again.png"
          />
          <span className="buy-again-message">
            Buy again
          </span>
        </button>
        <div className={`added-to-cart ${showAdded? "visible": ""}`}>
        <img src="images/icons/checkmark.png" />
          Added
        </div>
      </div>

      <div className="product-actions">
        <a >
          <button className="track-package-button button-secondary">
            Track package
          </button>
        </a>
      </div>
    </Fragment>
  );
}
