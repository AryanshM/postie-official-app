import { View, Text } from "react-native";
import React from "react";
import { Stack } from "expo-router";
import ProtectedRoute from "@/components/ProtectedRoute";
const _layout = () => {
  return( 
    <ProtectedRoute allowedType="ich">
     <Stack screenOptions={{ headerShown: false }}></Stack>;
    </ProtectedRoute>
    )
};

export default _layout;
