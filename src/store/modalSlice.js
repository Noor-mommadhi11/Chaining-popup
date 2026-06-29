import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  modals: [],
};

const modalSlice = createSlice({
  name: "modal",
  initialState,
  reducers: {
    openModal: (state, action) => {
      state.modals.push(action.payload);
    },

    closeModal: (state, action) => {
      const modalId = action.payload;

      state.modals = state.modals.filter(
        (modal) =>
          modal.id !== modalId &&
          modal.parentId !== modalId
      );
    },

    closeAllModals: (state) => {
      state.modals = [];
    },
  },
});

export const {
  openModal,
  closeModal,
  closeAllModals,
} = modalSlice.actions;

export default modalSlice.reducer;