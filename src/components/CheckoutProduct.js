import React, { useContext } from "react";
import ShoppingContext from "../context/shopping/shoppingContext";
import StarIcon from "@mui/icons-material/Star";
import "./CheckoutProduct.css";
import formatCurrency from "../utils/formatCurrency";
import PropTypes from "prop-types";


const CheckoutProduct = ({ id, image, title, rating, price, hideButton }) => {
  const shoppingContext = useContext(ShoppingContext);
  const { removeFromBasket } = shoppingContext;
  const removeFromBasketHandler = () => {
    removeFromBasket({ id: id });
  };

  return (
    <div className="checkout_product">
      <img className="checkout_product_image" src={image} alt="" />
      <div className="checkout_product_info">
        <p className="checkout_product_title">{title}</p>
        <div className="checkout_product_rating">
          {Array(rating)
            .fill()
            .map((_, i) => (
              <StarIcon key={i} style={{ color: "#de7921" }} />
            ))}
        </div>
        <p className="checkout_product_price">
          {" "}
          <strong>{formatCurrency(price)}</strong>
        </p>
        {!hideButton && (
          <button onClick={removeFromBasketHandler}>Remove From Basket</button>
        )}
      </div>
    </div>
  );
};

CheckoutProduct.propTypes = {
  id: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  rating: PropTypes.number.isRequired,
  price: PropTypes.number.isRequired,
  hideButton: PropTypes.bool,
};

export default CheckoutProduct;
