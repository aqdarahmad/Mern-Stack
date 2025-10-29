import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import counterReducer from "./counterSlice";
import postReducer from "./PostSlice";

const store = configureStore({
  reducer: {
    user: userReducer,
    counter: counterReducer,
    posts: postReducer
  },
});

export default store;
