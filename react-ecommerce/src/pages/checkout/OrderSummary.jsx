import { CheckoutProduct } from "./CheckoutProduct";

export function OrderSummary({cart, deliveryOptions, loadCart}) {

  return (
    <div className="order-summary">

      {cart.length === 0 ? (
        <div className="cart-empty-message">Your cart is empty.</div>
      ) : (
      
      deliveryOptions.length > 0 &&
        cart.map((cartItem) => {
          return (
            <CheckoutProduct key={cartItem.productId} deliveryOptions={deliveryOptions} cartItem={cartItem} loadCart={loadCart}/>
          )
        })
      )}
    </div>
  );
}
