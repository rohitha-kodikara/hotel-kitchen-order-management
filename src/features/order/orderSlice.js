import { createSlice } from "@reduxjs/toolkit";
import { createSelector } from "@reduxjs/toolkit";

const initialState = {
  tableOrders: [],
  takeawayOrders: [],
  nextOrderNumber: 1000,
};

const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {
    createTable: (state, action) => {
      const id = `#${state.nextOrderNumber}`;
      state.nextOrderNumber += 1;

      state.tableOrders.push({
        ...action.payload,
        id,
        tableId: action.payload.id,
        orderItems: [],
        createdAt: new Date().toISOString(),
        orderCalculations: {},
        orderStatus: "pending",
      });
    },
    createTakeaway: (state, action) => {
      const id = `#${state.nextOrderNumber}`;
      state.nextOrderNumber += 1;

      state.takeawayOrders.push({
        ...action.payload,
        id,
        tableId: action.payload.id,
        orderItems: [],
        createdAt: new Date().toISOString(),
        orderCalculations: {},
        orderStatus: "pending",
      });
    },
    //add an order items to the current table or takeaway order
    addItemToTable: (state, action) => {
      const { tableId, itemId } = action.payload;
      const order =
        state.tableOrders.find((order) => order.tableId === tableId) ??
        state.takeawayOrders.find((order) => order.tableId === tableId);

      if (!order) return;

      order.orderItems.push({ itemId, quantity: 1, note: "" });
    },
    //update the quantity of an order item
    //delta is the amount that we increase or decrease the quantity
    updateItemQuantity: (state, action) => {
      const { tableId, itemId, delta } = action.payload;

      //find the order for the given tableId in either tableOrders or takeawayOrders
      const order =
        state.tableOrders.find((order) => order.tableId === tableId) ??
        state.takeawayOrders.find((order) => order.tableId === tableId);

      //find the order item for the given itemId in the order's orderItems array
      const orderItem = order?.orderItems.find(
        (item) => item.itemId === itemId,
      );

      if (!orderItem) return;

      //redux uses immer under the hood, so we can directly mutate the state
      //so therefore we can directly update the quantity of the order item
      orderItem.quantity = Math.min(
        10,
        Math.max(1, orderItem.quantity + delta),
      );
    },
    updateItemNote: (state, action) => {
      const { tableId, itemId, note } = action.payload;

      //find the order for the given tableId in either tableOrders or takeawayOrders
      const order =
        state.tableOrders.find((order) => order.tableId === tableId) ??
        state.takeawayOrders.find((order) => order.tableId === tableId);

      //find the order item for the given itemId in the order's orderItems array
      const orderItem = order?.orderItems.find(
        (item) => item.itemId === itemId,
      );

      if (!orderItem) return;

      //redux uses immer under the hood, so we can directly mutate the state
      //so therefore we can directly update the note of the order item
      orderItem.note = note;
    },
    //remove an order item from the current table or takeaway order
    removeItemFromTable: (state, action) => {
      const { tableId, itemId } = action.payload;

      //find the order for the given tableId in either tableOrders or takeawayOrders
      const order =
        state.tableOrders.find((order) => order.tableId === tableId) ??
        state.takeawayOrders.find((order) => order.tableId === tableId);

      if (!order) return;

      //remove the order item from the order's orderItems array
      order.orderItems = order.orderItems.filter(
        (item) => item.itemId !== itemId,
      );
    },
    //clear all order items from the current table or takeaway order
    clearOrderItems: (state, action) => {
      const { tableId } = action.payload;

      //find the order for the given tableId in either tableOrders or takeawayOrders
      const order =
        state.tableOrders.find((order) => order.tableId === tableId) ??
        state.takeawayOrders.find((order) => order.tableId === tableId);

      if (!order) return;

      //clear all order items from the order's orderItems array
      order.orderItems = [];
    },
    //confirm order and send to kitchen
    sendOrderToKitchen: (state, action) => {
      const { tableId } = action.payload;

      //find the order for the given tableId in either tableOrders or takeawayOrders
      const order =
        state.tableOrders.find((order) => order.tableId === tableId) ??
        state.takeawayOrders.find((order) => order.tableId === tableId);

      if (!order) return;

      //set the order status to "sent"
      order.orderStatus = "confirmed";
      order.updatedAt = new Date().toISOString();
    },
  },
});

//selectors
const selectTableOrders = (state) => state.order.tableOrders;
const selectTakeawayOrders = (state) => state.order.takeawayOrders;

//memoizing to avoid unnecessary re-renders when the state
// changes
export const selectExistingTables = createSelector(
  [selectTableOrders, selectTakeawayOrders],
  (tableOrders, takeawayOrders) => [...tableOrders, ...takeawayOrders],
);

export const {
  createTable,
  createTakeaway,
  addItemToTable,
  updateItemQuantity,
  updateItemNote,
  removeItemFromTable,
  clearOrderItems,
  sendOrderToKitchen,
} = orderSlice.actions;
export default orderSlice.reducer;
