import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type RandomNumbersState = {
	values: number[];
};

const initialState: RandomNumbersState = {
	values: [],
};

const randomNumbersSlice = createSlice({
	name: "randomNumbers",
	initialState,
	reducers: {
		addRandomNumber(state, action: PayloadAction<number>) {
			state.values.push(action.payload);
		}
	},
});

export const { addRandomNumber } = randomNumbersSlice.actions;
export default randomNumbersSlice.reducer;

