import { View, Text, TouchableOpacity, Image, ScrollView } from "react-native";
import React from "react";
import ProgreessConsigment from "@/components/ProgreessConsigment";
import { useRouter } from "expo-router";
import { images } from "@/constants";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import MovingButton from "@/components/MovingButton";

export default function ItemDetails() {
  const router = useRouter();

  const moveToBack = () => {
    router.push("/(services)/(book-consigmnet)/RequestPickup");
  };

  const moveToNext = () => {
    router.push("/(services)/(book-consigmnet)/Pay");
  };

  return (
    <View className="flex-1 pb-2 bg-[#f9f9f9] px-4">
      {/* Header */}
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <ProgreessConsigment
          currentSteps={4}
          heading="  Order Summary"
          subheading="Review your parcel details and proceed for payment"
        />

        {/* Product Summary Section */}
        <View className="bg-white shadow-xl rounded-xl mt-10 p-4 mb-4">
          <View className="flex-row items-center gap-4">
            <Image
              source={images.pacKage}
              style={{ width: 80, height: 80, borderRadius: 8 }}
            />
            <View>
              <Text className="text-lg font-bold text-[#212121]">
                Package Details
              </Text>
              <Text className="text-sm text-gray-500 mt-1">
                Weight: <Text className="font-semibold">2kg</Text>
              </Text>
              <Text className="text-sm text-gray-500">
                Dimensions: <Text className="font-semibold">10x15x8 cm</Text>
              </Text>
            </View>
          </View>
        </View>

        {/* Sender & Receiver Details */}
        <View className="bg-white shadow-lg rounded-xl p-4 mb-4">
          <View className="flex-row items-center mb-4">
            <Ionicons
              name="person-circle-outline"
              size={24}
              color="#4CAF50"
              className="mr-2"
            />
            <Text className="text-lg font-semibold text-[#212121]">
              Sender Details
            </Text>
          </View>
          <Text className="text-sm text-gray-600 pl-6 mb-4">
            Priyanshu Tiwari, 123 Main Street, City, State, 123456
          </Text>

          <View className="flex-row items-center mb-4">
            <Ionicons
              name="location-outline"
              size={24}
              color="#4CAF50"
              className="mr-2"
            />
            <Text className="text-lg font-semibold text-[#212121]">
              Receiver Details
            </Text>
          </View>
          <Text className="text-sm text-gray-600 pl-6">
            Ravi, 456 Elm Street, City, State, 987654
          </Text>
        </View>

        {/* Pricing Summary */}
        <View className="bg-white shadow-lg rounded-xl p-4 mb-6">
          <View className="flex-row items-center mb-4">
            <Text className="text-lg font-semibold text-[#212121]">
              Pricing Details
            </Text>
          </View>
          <View className="flex-row justify-between mb-2">
            <Text className="text-sm text-gray-600">Item Charges:</Text>
            <Text className="text-sm text-gray-800">₹450.00</Text>
          </View>
          <View className="flex-row justify-between mb-2">
            <Text className="text-sm text-gray-600">Pickup Charges:</Text>
            <Text className="text-sm text-gray-800">₹50.00</Text>
          </View>
          <View className="flex-row justify-between mb-2">
            <Text className="text-sm text-gray-600">Taxes:</Text>
            <Text className="text-sm text-gray-800">₹50.00</Text>
          </View>
          <View className="border-t border-gray-300 my-2" />
          <View className="flex-row justify-between">
            <Text className="text-lg font-bold text-gray-800">Total:</Text>
            <Text className="text-lg font-bold text-[#FF5722]">₹550.00</Text>
          </View>
        </View>
      </ScrollView>
      {/* Action Buttons */}
      <MovingButton moveToBack={moveToBack} moveToNext={moveToNext} />
    </View>
  );
}
