import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  menuItems: [],
  category: "All",
};

const menuSlice = createSlice({
  name: "menu-manager",
  initialState,
  reducers: {},
});

export const { setMenuItems, setCategory } = menuSlice.actions;
export default menuSlice.reducer;
