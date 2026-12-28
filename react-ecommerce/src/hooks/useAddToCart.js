import { useState, useRef } from "react";
import axios from "axios";

export function useAddToCart(loadCart) {
  const [showAdded, setShowAdded] = useState(false);
  const addedTimeoutRef = useRef(null);

  const addToCart = async (productId, quantity) => {
    await axios.post("/api/cart-items", {
      productId,
      quantity,
    });
    setShowAdded(true);
    clearTimeout(addedTimeoutRef.current);
    addedTimeoutRef.current = setTimeout(() => {
      setShowAdded(false);
    }, 2000);
    await loadCart();
  };

  return { addToCart, showAdded };
}
