import { configureStore } from "@reduxjs/toolkit";
import counterSlice from "../slices/counter.slice";
import randomNumbersReducer from "../slices/randomNumbers.slice";
import viewModeReducer from "../slices/viewMode.slice";
import accountReducer from "../slices/account.slice";
import languageReducer from "../slices/language.slice";
import positionReducer from "../slices/position.slice";

const store = configureStore({
  reducer: {
    counter: counterSlice,
    randomNumbers: randomNumbersReducer,
    viewMode: viewModeReducer,
    accounts: accountReducer,
    language: languageReducer,
    position: positionReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
