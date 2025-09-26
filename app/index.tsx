import React from "react";
import { Text, View, StyleSheet } from "react-native";

export default function Index() {
  return (
    <View style={StyleSheet.container}
    >
      <Text>Hi isaac.</Text>
    </View>
  );
}


const StyleSheet = {
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
};