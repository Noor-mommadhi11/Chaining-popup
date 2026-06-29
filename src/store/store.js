import { configureStore } from "@reduxjs/toolkit";

import modalReducer from "./modalSlice";
import campaignReducer from "./campaignSlice";

export const store = configureStore({
  reducer: {
    modal: modalReducer,
    campaign: campaignReducer,
  },
});