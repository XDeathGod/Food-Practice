import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    AddItem: (state, actions) => {
      let existItem = state.find((item) => item.id === actions.payload.id);
      if (existItem) {
        return state.map((item) =>
          item.id === actions.payload.id ? { ...item, qty: item.qty + 1 } : item
        );
      } else {
        state.push(actions.payload);
      }
    },
    RemoveItem: (state, actions) => {
      return state.filter((i) => i.id !== actions.payload);
    },
    IncrementItem: (state, actions) => {
      let checkitem = state.find((item) => item.id === actions.payload.id);
      if (checkitem) {
        return state.map((item) =>
          item.id === actions.payload.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
    },
    DecrementItem: (state, actions) => {
      let checkitem = state.find((item) => item.id === actions.payload.id);
      if (checkitem) {
        return state.map((item) =>
          item.id === actions.payload.id ? { ...item, qty: item.qty - 1 } : item
        );
      }
    },
  },
});

export const { AddItem, RemoveItem, IncrementItem, DecrementItem } =
  cartSlice.actions;

export default cartSlice.reducer;
