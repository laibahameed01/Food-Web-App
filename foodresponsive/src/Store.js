
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from '../src/Components/Features/cartSlice';

const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

export default store;
