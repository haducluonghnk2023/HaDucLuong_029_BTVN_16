import { 
  getAllPosition, 
  deletePosition, 
  updatePosition, 
  addPosition 
} from "@/apis/position.apis";
import { createSlice } from "@reduxjs/toolkit";
import { Position } from "../../types/index";

type InitialState = {
  data: Position[];
  status: "IDLE" | "PENDING" | "FULFILLED" | "FAILED";
  error?: string;
};

const initialState: InitialState = {
  data: [],
  status: "IDLE",
  error: undefined,
};

const positionSlice = createSlice({
  name: "position",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Lấy tất cả vị trí
      .addCase(getAllPosition.pending, (state) => {
        state.status = "PENDING";
      })
      .addCase(getAllPosition.fulfilled, (state, action) => {
        state.status = "FULFILLED";
        // Nếu API trả về mảng => gán trực tiếp
        state.data = Array.isArray(action.payload)
          ? action.payload
          : action.payload?.data || [];
      })
      .addCase(getAllPosition.rejected, (state, action) => {
        state.status = "FAILED";
        state.error = action.error.message;
      })

      // Thêm vị trí mới
      .addCase(addPosition.fulfilled, (state, action) => {
        const newPosition =
          action.payload?.data && action.payload.data.id
            ? action.payload.data
            : action.payload;
        if (newPosition) state.data.push(newPosition);
      })

      // Xóa vị trí
      .addCase(deletePosition.fulfilled, (state, action) => {
        state.data = state.data.filter((p) => p.id !== action.payload);
      })

      // Cập nhật vị trí
      .addCase(updatePosition.fulfilled, (state, action) => {
        const updated = action.payload?.data || action.payload;
        const index = state.data.findIndex((p) => p.id === updated.id);
        if (index !== -1) state.data[index] = updated;
      });
  },
});

export default positionSlice.reducer;
