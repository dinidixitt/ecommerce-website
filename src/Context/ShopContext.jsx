import React, { createContext, useState } from 'react';
import all_product from '../Components/Assets/Frontend_Assets/all_product';

export const ShopContext = createContext(null);
const getDefaultCart = () => {
  let cart = {};
  for (let index = 0; index < all_product.length+1; index++) {
    cart[index] = 0;  // har product ki quantity = 0 initially
  }
  return cart;
};


const ShopContextProvider = (props) => {
  
  // one use state variable 
  const [cartItems, setCartItems] = useState(getDefaultCart());
 
  
  //Add item to cart
  const addToCart = (itemId) => {
    setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
  };
   
  //Remove item from cart
   const removeFromCart = (itemId) => {
    setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
  };

    // Get total cart amount
  const getTotalCartAmount = () => {
    let total = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        let itemInfo = all_product.find((product) => product.id === Number(item));
        total += itemInfo.new_price * cartItems[item];
      }
    }
    return total;
  }

  const getTotalCartItems = () =>{
    let totalItem = 0;
    for(const item in cartItems)
    {
      if(cartItems[item]>0)
      {
        totalItem+= cartItems[item];
      }
    }

    return totalItem;
  }
  
  const contextValue = {getTotalCartItems,getTotalCartAmount,all_product, cartItems ,addToCart, removeFromCart,};

  return (
    <ShopContext.Provider value={contextValue}>
      {props.children}
    </ShopContext.Provider>
  );
};

export default ShopContextProvider;
