import { Position } from "@/types";
import { axiosInstance } from "@/utils/axios-instance";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const getAllPosition = createAsyncThunk(
  "position/getAllPosition",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get("positions");
      return res.data; 
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const addPosition = createAsyncThunk(
  "position/addPosition",
  async (data: Omit<Position, "id" | "createdAt">, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.post("positions", data);
      return res.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);



export const deletePosition = createAsyncThunk(
  "position/deletePosition",
  async (id: number, { rejectWithValue }) => {
    try {
      await axiosInstance.delete(`positions/${id}`);
      return id; 
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const updatePosition = createAsyncThunk(
  "position/updatePosition",
  async ({ id, data }: { id: number; data: any }, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.put(`positions/${id}`, data);
      return res.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const getPositionById = createAsyncThunk(
  "position/getPositionById",
  async (id: number, { rejectWithValue }) => {
    try {
      const res = await axiosInstance.get(`positions/${id}`);
      return res.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);
