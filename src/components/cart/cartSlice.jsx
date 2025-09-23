import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: [],        
  productQuantities: {}, 
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setProductQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.cartItems.find((item) => item.id === id);
            state.productQuantities[id] = quantity;
      if(item ){
              item.quantity = quantity
      }
      else{
        return
      }
 

    },

    addToCart: (state, action) => {
      const { fatureele, quantity } = action.payload;
      const existingItem = state.cartItems.find((item) => item.id === fatureele.id);

      if (existingItem) {
        existingItem.quantity = quantity+1;
         state.productQuantities[fatureele.id] = existingItem.quantity;

      } else {
        state.cartItems.push({ ...fatureele, quantity });
        state.productQuantities[fatureele.id] = quantity;
      }
 
    },

    removeFromCart: (state, action) => {
      const id = action.payload;
      state.cartItems = state.cartItems.filter((item) => item.id !== id);
    },

    increaseQuantity: (state, action) => {
      const id = action.payload;
      const item = state.cartItems.find((item) => item.id === id);
      if (item) {
        item.quantity += 1;
        state.productQuantities[id] = item.quantity;
      }
    },

    decreaseQuantity: (state, action) => {
      const id = action.payload;
      const item = state.cartItems.find((item) => item.id === id);
      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1;
          state.productQuantities[id] = item.quantity;
        } else {
          state.cartItems = state.cartItems.filter((i) => i.id !== id);
          state.productQuantities[id] = 1; 
        }
      }
    },
  },
});

export const {
  setProductQuantity,
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} = cartSlice.actions;

export default cartSlice.reducer;
