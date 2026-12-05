import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  menuItems: [],
  category: "All",
};

const menuSlice = createSlice({
  name: "menu-manager",
  initialState,
  reducers: {
    addMenuItem: {
      prepare: (menuItem) => {
        return { payload: menuItem, id: nanoid() };
      },
      reducer: (state, action) => {
        state.menuItems.push(action.payload);
      },
    },
  },
});

export const { addMenuItem } = menuSlice.actions;
export default menuSlice.reducer;
