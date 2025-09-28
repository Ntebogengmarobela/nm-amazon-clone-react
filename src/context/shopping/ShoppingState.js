import React, { useReducer } from "react";
import ShoppingContext from "./shoppingContext";
import { shoppingReducer } from "./shoppingReducer";
import { v4 as uuidv4 } from "uuid";
import PropTypes from "prop-types";

const ShoppingState = (props) => {
  const intialState = { basket: [], user: null };
  const [state, dispatch] = useReducer(shoppingReducer, intialState);

  // Selectors
  const getBasketTotal = (basket) =>
    basket?.reduce((amount, item) => item.price + amount, 0);

  const addToBasket = async (item) => {
    dispatch({
      type: "ADD_TO_BASKET",
      payload: {
        ...item,
        uid: uuidv4(),
      },
    });
  };

  const emptyBasket = () => {
    dispatch({
      type: "EMPTY_BASKET",
    })
  }

  const removeFromBasket = (item) => {
    dispatch({
      type: "REMOVE_FROM_BASKET",
      payload: item,
    });
  };

  const setUser = (user) => {
    dispatch({
      type: "SET_USER",
      payload: user,
    });
  };

  return (
    <ShoppingContext.Provider
      value={{
        basket: state.basket,
        user: state.user,
        getBasketTotal,
        addToBasket,
        emptyBasket,
        removeFromBasket,
        setUser,
      }}
    >
      {props.children}
    </ShoppingContext.Provider>
  );
};

ShoppingState.propTypes = {
  children: PropTypes.node.isRequired,
};

export default ShoppingState;
