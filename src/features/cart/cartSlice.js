import { createSlice } from '@reduxjs/toolkit';
import { loadFromStorage } from '../../utils/storageUtils';


const defaultState = {
  cartItems: [],
  amount: 0,
  total: 0,
};

const initialState = loadFromStorage('cart') || defaultState

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // 1. ADD ITEM (Smart Logic)
    addItem: (state, action) => {
      const product = action.payload;
      
      // Check if item already exists
      const existingItem = state.cartItems.find((item) => item.id === product.id);

      if (existingItem) {
        // If yes, just increase quantity
        existingItem.quantity += 1;
      } else {
        // If no, add new item with quantity: 1
        state.cartItems.push({ ...product, quantity: 1 });
      }
    },
    
    // 2. REMOVE ITEM (New Logic)
    removeItem: (state, action) => {
      const itemId = action.payload;
      state.cartItems = state.cartItems.filter((item) => item.id !== itemId);
    },

    // 3. CLEAR CART
    clearCart: (state) => {
      state.cartItems = [];
    },
  },
});

// Export all three actions
export const { addItem, removeItem, clearCart } = cartSlice.actions;

export default cartSlice.reducer;