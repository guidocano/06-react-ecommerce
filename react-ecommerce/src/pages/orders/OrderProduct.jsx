import dayjs from "dayjs";
import { Fragment } from "react";
import { AddedMessage } from "../../components/AddedMessage";
import { useAddToCart } from "../../hooks/useAddToCart";
import { Link } from "react-router";

export function OrderProduct({ loadCart, orderId, orderProduct }) {

  const { addToCart, showAdded } = useAddToCart(loadCart)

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
          Arriving on: {dayjs(orderProduct.estimatedDeliveryTimeMs).format("MMMM D")}
        </div>
        <div className="product-quantity">Quantity: {orderProduct.quantity}</div>
        <button 
          className="buy-again-button button-primary"
          onClick={() => addToCart(orderProduct.product.id, 1)}
        >
          <img
            className="buy-again-icon"
            src="images/icons/buy-again.png"
          />
          <span className="buy-again-message">
            Buy again
          </span>
        </button>
        <AddedMessage showAdded={showAdded} />
      </div>

      <div className="product-actions">
          <Link to={`/tracking/${orderId}/${orderProduct.product.id}`} >
            <button className="track-package-button button-secondary">
              Track package
            </button>
          </Link>
      </div>
    </Fragment>
  );
}
