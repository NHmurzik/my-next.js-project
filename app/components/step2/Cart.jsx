"use client";

import { useReducer } from "react";
import { cartReducer } from "./cartReducer";

export default function Cart() {
  const [state, dispatch] = useReducer(cartReducer, { count: 0 });

  return (
    <div>
      <h2>Shopping Cart</h2>

      <p>Items in cart: {state.count}</p>

      <button onClick={() => dispatch({ type: "add" })}>
        +1
      </button>

      <button onClick={() => dispatch({ type: "remove" })}>
        -1
      </button>

      <button onClick={() => dispatch({ type: "reset" })}>
        Reset
      </button>
    </div>
  );
}