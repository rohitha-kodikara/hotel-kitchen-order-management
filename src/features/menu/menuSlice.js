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
      prepare: (menuItem) => ({
        payload: { ...menuItem, id: nanoid() },
      }),
      reducer: (state, action) => {
        state.menuItems.push(action.payload);
      },
    },
    //update Menu Item
    updateMenuItem: (state, action) => {
      const { id, updatedData } = action.payload;
      const item = state.menuItems.find((item) => item.id === id);
      if (item) {
        Object.assign(item, updatedData);
      }
    },
  },
});

export const { addMenuItem, updateMenuItem } = menuSlice.actions;
export default menuSlice.reducer;
