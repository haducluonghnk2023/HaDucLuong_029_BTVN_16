import React from "react";
import { View, Text, Button, FlatList } from "react-native";
import { useAppDispatch, useAppSelector } from "@/redux/hook";
import { toggleFavorite } from "@/redux/slices/account.slice";

const AccountList: React.FC = () => {
  const dispatch = useAppDispatch();
  const accounts = useAppSelector((state) => state.accounts.accounts);

  const renderItem = ({ item }: any) => (
    <View
      style={{
        backgroundColor: "#f3f4f6",
        marginVertical: 8,
        padding: 12,
        borderRadius: 8,
      }}
    >
      <Text style={{ fontSize: 16, fontWeight: "600" }}>{item.name}</Text>
      <Text>Lượt yêu thích: {item.favorites}</Text>
      <Button
        title={item.isFavorite ? "Bỏ yêu thích" : "Yêu thích"}
        color={item.isFavorite ? "#dc2626" : "#2563eb"}
        onPress={() => dispatch(toggleFavorite(item.id))}
      />
    </View>
  );

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 12 }}>
        Danh sách tài khoản
      </Text>
      <FlatList
        data={accounts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
      />
    </View>
  );
};

export default AccountList;
