import { createSlice } from "@reduxjs/toolkit";
import { createSelector } from "@reduxjs/toolkit";
import { menuItems } from "../../data/data";

const initialState = {
  tableOrders: [],
  takeawayOrders: [],
  nextOrderNumber: 1000,
  selectedTableId: null,
};

const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {
    //to manage currentTable in redux store instead of local state in OrderDashboard.jsx
    setCurrentTable: (state, action) => {
      state.selectedTableId = action.payload.id;
    },

    createTable: (state, action) => {
      const id = `#${state.nextOrderNumber}`;
      state.nextOrderNumber += 1;

      const now = new Date().toISOString();
      state.tableOrders.push({
        ...action.payload,
        id,
        orderItems: [],
        createdAt: now,
        updatedAt: now,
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
    //1.confirm order and send to kitchen
    //2.use the same action to backward the order status from preparing to confirmed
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
    //update order status to preparing
    updateOrderStatusToPreparing: (state, action) => {
      const { id } = action.payload;
      const order =
        state.tableOrders.find((order) => order.id === id) ??
        state.takeawayOrders.find((order) => order.id === id);

      if (!order) return;

      //set the order status to "preparing"
      order.orderStatus = "preparing";
      order.updatedAt = new Date().toISOString();
    },
    //update order status to ready
    updateOrderStatusToReady: (state, action) => {
      const { id } = action.payload;
      const order =
        state.tableOrders.find((order) => order.id === id) ??
        state.takeawayOrders.find((order) => order.id === id);

      if (!order) return;

      //set the order status to "ready"
      order.orderStatus = "ready";
      order.updatedAt = new Date().toISOString();
    },
    //update order status to served
    updateOrderStatusToServed: (state, action) => {
      const { id } = action.payload;
      const order =
        state.tableOrders.find((order) => order.id === id) ??
        state.takeawayOrders.find((order) => order.id === id);
      if (!order) return;

      //set the order status to "served"
      order.orderStatus = "served";
      order.updatedAt = new Date().toISOString();

      //clear entire table order items when the order is served
      const now = new Date().toISOString();

      // Start a fresh order for this table.
      order.id = `#${state.nextOrderNumber}`;
      state.nextOrderNumber += 1;
      order.orderItems = [];
      order.orderCalculations = {};
      order.orderStatus = "pending";
      order.createdAt = now;
      order.updatedAt = now;
    },
  },
});

//====================selectors============================
const selectTableOrders = (state) => state.order.tableOrders;
const selectTakeawayOrders = (state) => state.order.takeawayOrders;

//assigning predefined values

//memoizing to avoid unnecessary re-renders when the state
// changes
export const selectExistingTables = createSelector(
  [selectTableOrders, selectTakeawayOrders],
  (tableOrders, takeawayOrders) => [...tableOrders, ...takeawayOrders],
);

export const currentTableOrder = createSelector(
  [selectExistingTables, (_state, tableId) => tableId],
  (existingOrders, tableId) =>
    existingOrders.find((order) => order.tableId === tableId),
);

//geting the orders where order status is "confirmed" and "preparing"
export const selectConfirmedTableOrders = createSelector(
  [selectTableOrders, selectTakeawayOrders],
  (tableOrders, takeawayOrders) =>
    [...tableOrders, ...takeawayOrders].filter(
      (order) => order.orderStatus === "confirmed",
    ),
);

//getting the orders where order status is "preparing"
export const selectPreparingTableOrders = createSelector(
  [selectTableOrders, selectTakeawayOrders],
  (tableOrders, takeawayOrders) =>
    [...tableOrders, ...takeawayOrders].filter(
      (order) => order.orderStatus === "preparing",
    ),
);
//getting the orders where order status is "ready"
export const selectReadyToServeTableOrders = createSelector(
  [selectTableOrders, selectTakeawayOrders],
  (tableOrders, takeawayOrders) =>
    [...tableOrders, ...takeawayOrders].filter(
      (order) =>
        order.orderStatus === "ready" || order.orderStatus === "served",
    ),
);

//getting data to the kitchen dashboard data with the item names
// const selectMenuItems = (state) => state.menu.menuItems;
const selectMenuItems = () => menuItems;
const selectOrder = (_state, order) => order;

export const selectOrderItemsWithMenuDetails = createSelector(
  [selectMenuItems, selectOrder],
  (menuItems, order) =>
    (order?.orderItems ?? []).map((orderItem) => ({
      ...orderItem,
      menuItem: menuItems.find((item) => item.id === orderItem.itemId),
    })),
);

export const {
  setCurrentTable,
  createTable,
  createTakeaway,
  addItemToTable,
  updateItemQuantity,
  updateItemNote,
  removeItemFromTable,
  clearOrderItems,
  sendOrderToKitchen,
  updateOrderStatusToPreparing,
  updateOrderStatusToReady,
  updateOrderStatusToServed,
} = orderSlice.actions;
export default orderSlice.reducer;
