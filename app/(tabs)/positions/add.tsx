import React from "react";
import { ScrollView, StyleSheet, Alert } from "react-native";
import { useRouter } from "expo-router";
import { useAppDispatch } from "@/redux/hook";
import { addPosition } from "@/apis/position.apis";
import PositionForm from "../../../components/PositionForm";
import { Position } from "@/types";

export default function AddPositionScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const handleAddPosition = async (
    data: Omit<Position, "id" | "createdAt">
  ) => {
    try {
      await dispatch(addPosition(data)).unwrap();
      Alert.alert("Thành công", "Đã thêm vị trí mới!");
      if (router.canGoBack()) {
        router.back();
      }
    } catch (error: any) {
      Alert.alert("Lỗi", error?.message || "Không thể thêm vị trí");
    }
  };

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      <PositionForm
        onSubmit={handleAddPosition}
        submitButtonText="Thêm vị trí"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
});
