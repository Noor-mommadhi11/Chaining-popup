import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  campaigns: [],
  campaignName: "",
  audience: "",
  hasUnsavedChanges: false,
};

const campaignSlice = createSlice({
  name: "campaign",
  initialState,

  reducers: {
    setCampaignName: (state, action) => {
      state.campaignName = action.payload;
    },

    setAudience: (state, action) => {
      state.audience = action.payload;
    },

    setUnsavedChanges: (state, action) => {
      state.hasUnsavedChanges = action.payload;
    },

    saveCampaign: (state) => {
      state.campaigns.push({
        id: Date.now(),
        campaignName: state.campaignName,
        audience: state.audience,
      });

      state.campaignName = "";
      state.audience = "";
      state.hasUnsavedChanges = false;
    },

    resetCampaign: (state) => {
      state.campaignName = "";
      state.audience = "";
      state.hasUnsavedChanges = false;
    },
  },
});

export const {
  setCampaignName,
  setAudience,
  setUnsavedChanges,
  saveCampaign,
  resetCampaign,
} = campaignSlice.actions;

export default campaignSlice.reducer;