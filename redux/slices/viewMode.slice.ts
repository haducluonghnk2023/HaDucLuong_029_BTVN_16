import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type ViewModeState = {
  mode: "grid" | "list";
};

const initialState: ViewModeState = {
  mode: "list", // mặc định hiển thị dạng danh sách
};

const viewModeSlice = createSlice({
  name: "viewMode",
  initialState,
  reducers: {
    setViewMode(state, action: PayloadAction<"grid" | "list">) {
      state.mode = action.payload;
    },
    toggleViewMode(state) {
      state.mode = state.mode === "grid" ? "list" : "grid";
    },
  },
});

export const { setViewMode, toggleViewMode } = viewModeSlice.actions;
export default viewModeSlice.reducer;
