import axios from "axios";
import dayjs from "dayjs";
import { formatMoney } from "../../utils/money";
import { DeliveryOptions } from "./DeliveryOptions";
import { useState } from "react";

export function CheckoutProduct({ deliveryOptions, cartItem, loadCart }) {

  const [showQuantityDropdown, setShowQuantityDropdown] = useState(false);
  const [ quantity, setQuantity] = useState(cartItem.quantity)

  const selectQuantity = (event) => {
    setQuantity(Number(event.target.value))
  }

  const updateProduct = async () => {
    await axios.put(`/api/cart-items/${cartItem.productId}`, {
      quantity
    });
    await loadCart();
    setShowQuantityDropdown(false)
  }

  const selectedDeliveryOption = deliveryOptions.find((deliveryOption) => {
    return deliveryOption.id === cartItem.deliveryOptionId;
  });

  const deleteCartItem = async () => {
    await axios.delete(`/api/cart-items/${cartItem.productId}`);
    await loadCart();
  };

  return (
    <div key={cartItem.productId} className="cart-item-container">
      <div className="delivery-date">
        {dayjs(selectedDeliveryOption.estimatedDeliveryTimeMs).format(
          "dddd, MMMM D",
        )}
      </div>

      <div className="cart-item-details-grid">
        <img className="product-image" src={cartItem.product.image} />

        <div className="cart-item-details">
          <div className="product-name">{cartItem.product.name}</div>
          <div className="product-price">
            {formatMoney(cartItem.product.priceCents)}
          </div>
          <div className="product-quantity">
            <span>
              Quantity:{" "}
              <span className="quantity-label">
                {showQuantityDropdown ? (
                  <select
                  value={quantity}
                  onChange={selectQuantity}
                  >
                    <option value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="7">7</option>
                    <option value="8">8</option>
                    <option value="9">9</option>
                    <option value="10">10</option>
                  </select>
                ) : (
                  quantity
                )}
              </span>
            </span>
            <span
              className="update-quantity-link link-primary"
              onClick={() => {
                showQuantityDropdown ? updateProduct() : setShowQuantityDropdown(true)
              }}
            >
              {showQuantityDropdown ? "Save" : "Update"}
            </span>
            <span
              className="delete-quantity-link link-primary"
              onClick={deleteCartItem}
            >
              Delete
            </span>
            <div className="product-quantity-container"></div>
          </div>
        </div>

        <DeliveryOptions
          cartItem={cartItem}
          loadCart={loadCart}
          deliveryOptions={deliveryOptions}
        />
      </div>
    </div>
  );
}
