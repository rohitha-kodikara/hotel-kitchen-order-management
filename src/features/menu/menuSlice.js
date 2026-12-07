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
    //delete Menu Item
    deleteMenuItem: (state, action) => {
      const id = action.payload;
      state.menuItems = state.menuItems.filter((item) => item.id !== id);
    },
    //update priceChange
    updatePriceChange: (state, action) => {
      const { id, newPrice } = action.payload;
      const item = state.menuItems.find((item) => item.id === id);
      if (item) {
        item.price = newPrice;
      }
    },
    //bulk update from available to sold out
    bulkUpdateSoldOut: (state, action) => {
      const idsToUpdate = action.payload;
      state.menuItems.forEach((item) => {
        if (idsToUpdate.includes(item.id)) {
          item.available = false;
        }
      });
    },
    //bulk update from sold out to available
    bulkUpdateAvailable: (state, action) => {
      const idsToUpdate = action.payload;
      state.menuItems.forEach((item) => {
        if (idsToUpdate.includes(item.id)) {
          item.available = true;
        }
      });
    },
    //bulk delete items
    bulkDeleteItems: (state, action) => {
      const idsToDelete = action.payload;
      state.menuItems = state.menuItems.filter(
        (item) => !idsToDelete.includes(item.id),
      );
    },
  },
});

export const {
  addMenuItem,
  updateMenuItem,
  deleteMenuItem,
  updatePriceChange,
  bulkUpdateSoldOut,
  bulkUpdateAvailable,
  bulkDeleteItems,
} = menuSlice.actions;
export default menuSlice.reducer;
