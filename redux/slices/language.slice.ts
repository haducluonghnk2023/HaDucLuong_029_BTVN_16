import { createSlice } from "@reduxjs/toolkit";

type LanguageState = {
  language: "en" | "vi";
};

const initialState: LanguageState = {
  language: "en", 
};

const languageSlice = createSlice({
  name: "language",
  initialState,
  reducers: {
    setEnglish(state) {
      state.language = "en";
    },
    setVietnamese(state) {
      state.language = "vi";
    },
    toggleLanguage(state) {
      state.language = state.language === "en" ? "vi" : "en";
    },
  },
});

export const { setEnglish, setVietnamese, toggleLanguage } =
  languageSlice.actions;
export default languageSlice.reducer;
