import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/redux/hook";
import { getPositionById, updatePosition } from "@/apis/position.apis";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
} from "react-native";
import PositionForm from "@/components/PositionForm";

export default function EditPositionScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const dispatch = useAppDispatch();

  // Lấy state từ Redux
  const { data, status } = useAppSelector((state: any) => state.position);

  // Tìm vị trí cần sửa trong danh sách
  const position = data.find((p: any) => p.id === Number(id));

  useEffect(() => {
    // Nếu chưa có dữ liệu thì gọi API fetch riêng
    if (!position && id) {
      dispatch(getPositionById(Number(id)));
    }
  }, [id, position, dispatch]);

  const handleUpdatePosition = async (formData: any) => {
    await dispatch(updatePosition({ id: Number(id), data: formData }));
    Alert.alert("Thành công", "Đã cập nhật vị trí!");
    router.back();
  };

  if (status === "PENDING") return <ActivityIndicator size="large" />;
  if (!position)
    return <Text style={styles.errorText}>Không tìm thấy vị trí.</Text>;

  return (
    <ScrollView style={styles.container}>
      <PositionForm
        onSubmit={handleUpdatePosition}
        initialValues={position} // ✅ truyền đúng object cần sửa
        submitButtonText="Cập nhật"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
  },
  errorText: {
    textAlign: "center",
    color: "red",
    fontSize: 16,
    marginTop: 20,
  },
});
