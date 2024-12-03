import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import { useRouter } from "expo-router";

const CheckIn = () => {

  const router = useRouter()
  return (
    <View className="items-center justify-center">
      <TouchableOpacity onPress={ () => {
        router.replace("/(services)/(check-in)/Scan")

      }}>
        <Text>Scan</Text>
      </TouchableOpacity>
    </View>
  );
};

export default CheckIn;
