import { useAppDispatch, useAppSelector } from "@/redux/hook";
import { addRandomNumber } from "@/redux/slices/randomNumbers.slice";
import React from "react";
import { Button, FlatList, Text, View } from "react-native";

const RandomNumber: React.FC = () => {
  const dispatch = useAppDispatch();
  const values = useAppSelector((state) => state.randomNumbers.values);

  const handleAdd = () => {
    const random = Math.floor(Math.random() * 1000);
    dispatch(addRandomNumber(random));
  };

  return (
    <View style={{ gap: 12 }}>
      <Text style={{ fontSize: 18, fontWeight: "600" }}>Random numbers</Text>
      <View style={{ flexDirection: "row", gap: 12 }}>
        <Button title="Add" onPress={handleAdd} />
      </View>
      <FlatList
        data={values}
        keyExtractor={(item, index) => `${item}-${index}`}
        renderItem={({ item, index }) => (
          <View style={{ paddingVertical: 8 }}>
            <Text>
              {index + 1}. {item}
            </Text>
          </View>
        )}
        ListEmptyComponent={<Text>Chưa có số nào</Text>}
      />
    </View>
  );
};

export default RandomNumber;
