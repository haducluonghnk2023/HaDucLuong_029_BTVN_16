import React from "react";
import { View, Text, Button, FlatList } from "react-native";
import { useAppDispatch, useAppSelector } from "@/redux/hook";
import { toggleViewMode } from "@/redux/slices/viewMode.slice";

const mockData = [
  { id: 1, name: "Sản phẩm A" },
  { id: 2, name: "Sản phẩm B" },
  { id: 3, name: "Sản phẩm C" },
  { id: 4, name: "Sản phẩm D" },
];

const DataView: React.FC = () => {
  const dispatch = useAppDispatch();
  const mode = useAppSelector((state) => state.viewMode.mode);

  const renderItem = ({ item }: any) => (
    <View
      style={{
        flex: mode === "grid" ? 0.5 : 1,
        backgroundColor: "#f3f4f6",
        margin: 6,
        padding: 16,
        borderRadius: 8,
        alignItems: "center",
      }}
    >
      <Text>{item.name}</Text>
    </View>
  );

  return (
    <View style={{ padding: 12 }}>
      <Text style={{ fontSize: 20, fontWeight: "600", marginBottom: 12 }}>
        Hiển thị dạng: {mode === "grid" ? "Lưới" : "Danh sách"}
      </Text>
      <Button
        title={`Chuyển sang dạng ${mode === "grid" ? "Danh sách" : "Lưới"}`}
        onPress={() => dispatch(toggleViewMode())}
      />

      <FlatList
        data={mockData}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        numColumns={mode === "grid" ? 2 : 1}
      />
    </View>
  );
};

export default DataView;
