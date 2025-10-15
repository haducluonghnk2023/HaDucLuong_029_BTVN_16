import React from "react";
import { View, Text, Button } from "react-native";
import { useAppDispatch, useAppSelector } from "@/redux/hook";
import { toggleLanguage } from "@/redux/slices/language.slice";

const LanguageSwitcher: React.FC = () => {
  const dispatch = useAppDispatch();
  const language = useAppSelector((state) => state.language.language);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <Text style={{ fontSize: 22, fontWeight: "600", marginBottom: 20 }}>
        Ngôn ngữ hiện tại: {language === "en" ? "English" : "Tiếng Việt"}
      </Text>

      <Button
        title={
          language === "en" ? "Chuyển sang Tiếng Việt" : "Switch to English"
        }
        onPress={() => dispatch(toggleLanguage())}
      />
    </View>
  );
};

export default LanguageSwitcher;
