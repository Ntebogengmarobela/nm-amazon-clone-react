import React, { useContext } from "react";
import "./Product.css";
import StarIcon from "@mui/icons-material/Star";
import ShoppingContext from "../context/shopping/shoppingContext";
import PropTypes from "prop-types";


const Product = ({ id, image, title, rating, price }) => {
  const shoppingContext = useContext(ShoppingContext);
  const { addToBasket } = shoppingContext;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-ZA", {
      style: "currency",
      currency: "ZAR",
    }).format(amount);
  };

  const addToBasketHandler = () => {
    addToBasket({ id, image, title, rating, price,  });
  };
  return (
    <div className="product" key={id}>
      <img src={image} alt="" />
      <div className="product_info">
        <p>{title}</p>
        <div className="product_rating">
          {Array(rating)
            .fill()
            .map((_, i) => (
              <StarIcon key={i} style={{ color: "#de7921" }} />
            ))}
        </div>
        <p className="product_price">
          <strong>{formatCurrency(price)}</strong>
        </p>
      </div>
      <button className="product_button" onClick={addToBasketHandler}>
        Add to Basket
      </button>
    </div>
  );
};

Product.propTypes = {
  id: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  rating: PropTypes.number.isRequired,
  price: PropTypes.number.isRequired,
};


export default Product;
