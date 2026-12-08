import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  tableOrders: [],
  takeawayOrders: [],
  category: "all",
};

const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {
    placeOrder: (state, action) => {
      const { orderType, orderDetails } = action.payload;
      if (orderType === "table") {
        state.tableOrders.push(orderDetails);
      } else if (orderType === "takeaway") {
        state.takeawayOrders.push(orderDetails);
      }
    },
  },
});

export const { placeOrder } = orderSlice.actions;
export default orderSlice.reducer;
