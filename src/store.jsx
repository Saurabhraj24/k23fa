// storee.js
import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./ReduxSlicer";

const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});

export default store;
