import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./features/cart/cartSlice"; // Adjust path if needed
import { productsApi } from "./features/api/productsApi";
import uiReducer from "./features/ui/uiSlice";


export const store = configureStore({
  reducer: {
    // The Cart Slice (Local State)
    cart: cartReducer,
    ui:uiReducer,
    // The API Slice (Server State)
    // We use the computed key [productsApi.reducerPath] to automatically naming it
    [productsApi.reducerPath]: productsApi.reducer,
  },

  // 2. Add the Middleware
  // This enables caching, polling, and invalidation for the API
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productsApi.middleware),
});