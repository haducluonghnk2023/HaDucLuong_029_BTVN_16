import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type Account = {
  id: number;
  name: string;
  favorites: number; // số lượt yêu thích
  isFavorite: boolean; // người dùng có đang yêu thích tài khoản này không
};

type AccountState = {
  accounts: Account[];
};

const initialState: AccountState = {
  accounts: [
    { id: 1, name: "Nguyễn Văn A", favorites: 12, isFavorite: false },
    { id: 2, name: "Trần Thị B", favorites: 5, isFavorite: false },
    { id: 3, name: "Lê Văn C", favorites: 8, isFavorite: false },
  ],
};

const accountSlice = createSlice({
  name: "accounts",
  initialState,
  reducers: {
    toggleFavorite(state, action: PayloadAction<number>) {
      const account = state.accounts.find((acc) => acc.id === action.payload);
      if (account) {
        account.isFavorite = !account.isFavorite;
        // cập nhật số lượt yêu thích
        account.isFavorite ? account.favorites++ : account.favorites--;
      }
    },
  },
});

export const { toggleFavorite } = accountSlice.actions;
export default accountSlice.reducer;
