import {
  View,
  Text,
  ScrollView,
  Animated,
  Dimensions,
  Image,
  TextInput,
} from "react-native";
import React, { useEffect, useState } from "react";
import Ionicons from "@expo/vector-icons/Ionicons";
import { images } from "@/constants";
import Banner from "@/components/Banner";
import ServiceCard from "@/components/ServiceCard";
import { router, useRouter } from "expo-router";
import { useDispatch, useSelector } from "react-redux";
import { fetchData } from "@/redux/slices/userDataSlice";
import store from "@/redux/store";
import {
  green100,
  white,
} from "react-native-paper/lib/typescript/styles/themes/v2/colors";
import { useFonts } from "expo-font";
import { TouchableOpacity } from "react-native";

const PrintSlip = () => {
  const [fonts] = useFonts({
    RobotoBold: require("../../../assets/fonts/Roboto-Bold.ttf"), // Update the path as needed
    RobotoRegular: require("../../../assets/fonts/Roboto-Regular.ttf"),
    PoppinsRegular: require("../../../assets/fonts/Poppins-Regular.ttf"),
    PoppinsBold: require("../../../assets/fonts/Poppins-Bold.ttf"),
  });

  const handleNext = () => {
    router.replace("/(services)/(printSlip)/Details");
  };
  return (
    <View className="flex-1 bg-[#F5F5F5] rounded-t-3xl pt-6  shadow-md ">
      <Image
        style={{ height: 350, marginHorizontal: 30, width: "auto" }}
        source={images.printSlipImage}
      ></Image>

      <View className="items-center ">
        <Text className="text-xl" style={{ fontFamily: "PoppinsBold" }}>
          Ready to Serve You!
        </Text>

        <Text style={{ fontFamily: "PoppinsBold" }} className="text-xl">
          Enter Your Consignment ID First.
        </Text>
      </View>

      <View className="items-center mt-10">
        <View
          className={`flex-row w-[90%] border-2 rounded-xl ${
            false
              ? "border-green-500 bg-green-50 text-green-700"
              : "border-red-600/70 bg-red-50/50 text-red-700"
          }`}
        >
          <TextInput
            className="flex-1 p-3 text-xl "
            placeholder="ex. 210866594"
          />
        </View>
        <TouchableOpacity
          className="w-[45%] bg-[#CD3431] rounded-lg p-4 mt-6 items-center"
          accessible={true}
          accessibilityLabel=""
          onPress={handleNext}
        >
          <Text className="text-white text-lg font-semibold ">Next</Text>
        </TouchableOpacity>

        <Text className="mt-6" style={{ fontFamily: "PoppinsRegular" }}>
          OR{" "}
        </Text>

        <TouchableOpacity
          onPress={() => {
            router.replace("/(services)/(book-consigmnet)/ArticleDetails");
          }}
        >
          <Text
            className="text-2xl mt-6 color-[#CD3431]"
            style={{ fontFamily: "PoppinsBold" }}
          >
            Create New Consignment →
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default PrintSlip;
