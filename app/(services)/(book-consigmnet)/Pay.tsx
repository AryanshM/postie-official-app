import { View, Text, TouchableOpacity, ScrollView, Image } from "react-native";
import React from "react";
import { MaterialIcons } from "@expo/vector-icons";
import ProgreessConsigment from "@/components/ProgreessConsigment";

export default function Pay() {
  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="bg-white">
      {/* Header Section */}
      <ProgreessConsigment
        currentSteps={5}
        heading=" Complete Your Payment"
        subheading=" A few steps away from dispatching your parcel! "
      />

      {/* Razorpay Payment Section */}
      <View className="px-4 pt-10 pb-6">
        <View className="bg-white shadow-lg rounded-lg p-6">
          <Text className="text-lg font-bold text-primaryColor mb-4">
            Payment Summary
          </Text>
          <View className="flex-row justify-between mb-3">
            <Text className="text-base text-gray-700">Item Charges:</Text>
            <Text className="text-base font-medium text-gray-700">₹500.00</Text>
          </View>
          <View className="flex-row justify-between mb-3">
            <Text className="text-base text-gray-700">Pickup Charges:</Text>
            <Text className="text-base font-medium text-gray-700">₹50.00</Text>
          </View>
          <View className="flex-row justify-between mb-3">
            <Text className="text-base text-gray-700">Taxes:</Text>
            <Text className="text-base font-medium text-gray-700">₹50.00</Text>
          </View>
          <View className="border-t border-gray-200 my-2" />
          <View className="flex-row justify-between">
            <Text className="text-xl font-bold text-gray-900">Total:</Text>
            <Text className="text-xl font-bold text-primaryColor">₹600.00</Text>
          </View>
        </View>
      </View>

      {/* Razorpay Payment Logo */}
      <View className="items-center mt-6">
        <Image
          source={{
            uri: "https://cdn.razorpay.com/logo.png",
          }}
          style={{ width: 150, height: 40 }}
          resizeMode="contain"
        />
      </View>

      {/* Secure Payment Label */}
      <View className="flex-row justify-center items-center mt-4">
        <MaterialIcons name="lock-outline" size={20} color="#28a745" />
        <Text className="text-sm text-gray-500 ml-2">100% Secure Payment</Text>
      </View>

      {/* Pay Now Button */}
      <View className="px-4 py-8">
        <TouchableOpacity
          className="bg-primaryColor py-3 rounded-xl shadow-md flex-row justify-center items-center"
          activeOpacity={0.9}
          onPress={() => {
            // Razorpay payment integration logic here
          }}
        >
          <MaterialIcons name="payment" size={24} color="white" />
          <Text className="text-white font-bold text-lg ml-2">Pay Now</Text>
        </TouchableOpacity>
      </View>

      {/* Footer Section */}
      <View className="bg-gray-50 py-4 items-center">
        <Text className="text-sm text-gray-500 text-center px-4">
          By proceeding, you agree to our{" "}
          <Text className="text-primaryColor font-medium">
            Terms of Service
          </Text>{" "}
          and{" "}
          <Text className="text-primaryColor font-medium">Privacy Policy</Text>.
        </Text>
      </View>
    </ScrollView>
  );
}
