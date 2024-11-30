import { configureStore } from "@reduxjs/toolkit";
import dataReducer from "./slices/userDataSlice";

const store = configureStore({
  reducer: {
    userData: dataReducer,
  },
});

export default store;
