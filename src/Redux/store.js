import { configureStore } from '@reduxjs/toolkit';
import PasteReducer from './PasteSlice.js'

const store = configureStore({
  reducer: {
    paste: PasteReducer,
  },
});

export default store;
