import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { GetData } from "./api";
const api = import.meta.env.VITE_API_URL;

export interface CounterState {
  value: number;
  isLoading: boolean;
  todos: ITodo[];
}

interface ITodo {
  id: number;
  name: string;
  description: string;
  completed: boolean;
  images: [];
}

const initialState: CounterState = {
  value: 0,
  isLoading: false,
  todos: [],
};

export const TodoSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(GetData.fulfilled, (state, action) => {
      state.todos = action.payload;
      state.isLoading = false;
    });
  },
});

export const {} = TodoSlice.actions;

export default TodoSlice.reducer;
