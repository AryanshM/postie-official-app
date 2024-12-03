import { View, Text, Image, TextInput, TouchableOpacity } from "react-native";
import React from "react";
import { useFonts } from "expo-font";
import { useRouter } from "expo-router";
import { icons, images } from "@/constants";
import { Ionicons } from "@expo/vector-icons";
import CartonCard from "@/components/CartonCard";

const CheckOut = () => {
  const [fontsLoaded] = useFonts({
    RobotoBold: require("../../../assets/fonts/Roboto-Bold.ttf"),
    RobotoRegular: require("../../../assets/fonts/Roboto-Regular.ttf"),
    PoppinsRegular: require("../../../assets/fonts/Poppins-Regular.ttf"),
    PoppinsBold: require("../../../assets/fonts/Poppins-Bold.ttf"),
  });

  const router = useRouter();

  if (!fontsLoaded) return null;

  return (
    <View className="flex-1 bg-[#F8FAFC] px-4">
      {/* Header */}
      <View className="flex-row items-center mt-6">
        <TouchableOpacity
          onPress={() => router.replace("/(home-screen)/(spo)/(tabs)/Home")}
          className="p-2 bg-[#ECECEC] rounded-full"
        >
          <Ionicons name="arrow-back-outline" size={26} color="#333" />
        </TouchableOpacity>
        <Text
          className="text-xl font-semibold ml-4"
          style={{ fontFamily: "PoppinsBold", color: "#333" }}
        >
          Check-Out Incoming Cartons
        </Text>
      </View>

      {/* Search Bar */}
      <View
        className="flex-row gap-1 items-center mt-6 px-4 py-1 mb-6"
        style={{
          backgroundColor: "#FFF",
          borderRadius: 15,
          shadowColor: "#000",
          shadowOpacity: 0.1,
          shadowRadius: 5,
          elevation: 4,
        }}
      >
        <Ionicons
          name="search-outline"
          size={22}
          className="mb-1"
          color="#999"
        />
        <TextInput
          className="ml-3 flex-1  text-base"
          placeholder="Search cartons by ID"
          placeholderTextColor="#999"
          style={{ fontFamily: "PoppinsRegular" }}
        />
      </View>

      {/* Illustration and Text */}
      <View className="items-center mb-8">
        <TouchableOpacity
          style={{
            height: 100,
            width: 100,
          }}
          onPress={() => {
            router.replace("/(services)/(check-out)/ScanDelivery");
          }}
        >
          <Image
            source={icons.checkInIcon}
            style={{ width: "100%", height: "100%", resizeMode: "contain" }}
          />
        </TouchableOpacity>
      </View>

      {/* Todays Cartons */}

      <Text
        className="text-lg"
        style={{ fontFamily: "PoppinsBold", color: "#333", marginVertical: 20 }}
        onPress={() => {
          router.replace("/(services)/(check-out)/ScanDelivery");
        }}
      >
        Today's Cartons
      </Text>

      <CartonCard
        cartonID="105"
        to="Ghaziabad"
        totalConsignment="30"
        date="12/21/31"
      />

      {/* Highlight Section */}

      {/* New Carton Button */}
      <TouchableOpacity
        onPress={() => {
          router.replace("/(services)/(check-out)/ScanDelivery");
        }}
        className="absolute bottom-10 left-6 right-6 bg-[#CD3431] py-4 rounded-lg"
        style={{
          shadowColor: "#CD3431",
          shadowOpacity: 0.2,
          shadowRadius: 10,
          elevation: 5,
        }}
      >
        <Text
          className="text-white text-center text-lg"
          style={{ fontFamily: "PoppinsBold" }}
        >
          Check-Out Cartons
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default CheckOut;
