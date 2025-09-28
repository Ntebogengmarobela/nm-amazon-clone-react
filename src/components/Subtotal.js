import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import ShoppingContext from "../context/shopping/shoppingContext";
import formatCurrency from "../utils/formatCurrency";
import "./Subtotal.css";

const Subtotal = () => {
  const navigate = useNavigate();
  const shoppingContext = useContext(ShoppingContext);
  const { basket, getBasketTotal } = shoppingContext;
  const total = basket.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="subtotal">
      <p>
        Subtotal({basket.length} items):{" "}
        <strong>{formatCurrency(total)}</strong>
      </p>
      <small className="subtotal_gift">
        <input type="checkbox" />
        This order contains a gift
      </small>
      <button onClick={(e) => navigate("/payment")}>Proceed to Checkout</button>
    </div>
  );
};

export default Subtotal;
