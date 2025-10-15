import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import { useAppDispatch, useAppSelector } from "@/redux/hook";
import { increase, decrease } from "@/redux/slices/counter.slice";

export default function Counter() {
  const result = useAppSelector((state) => state.counter);
  const dispatch = useAppDispatch();

  return (
    <View style={style.container}>
      <Text style={style.text}>Counter : {result.value}</Text>
      <Button title="increase" onPress={() => dispatch(increase())} />
      <Button title="decrease" onPress={() => dispatch(decrease())} />
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 30,
    fontWeight: "700",
  },
});
