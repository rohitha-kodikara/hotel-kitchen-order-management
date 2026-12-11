import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  newOrders: [],
  preparingOrders: [],
  readyToServeOrders: [],
};

const kitchenSlice = createSlice({
  name: "kitchen",
  initialState,
  reducers: {
    startPreparingOrder: {
      prepare: (order) => ({
        payload: { ...order, id: nanoid() },
      }),
      reducer: (state, action) => {
        state.preparingOrders.push(action.payload);
      },
    },
  },
});

export const { startPreparingOrder } = kitchenSlice.actions;
export default kitchenSlice.reducer;
