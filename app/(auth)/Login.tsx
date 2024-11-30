import {
  ImageBackground,
  View,
  StyleSheet,
  Image,
  Text,
  TextInput,
} from "react-native";
import React, { useState, useEffect } from "react";
import { images } from "../../constants/index";
import { Redirect, useLocalSearchParams } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { jwtDecode } from "jwt-decode";
import axios from "axios";
import { useRouter } from "expo-router";
import { TouchableOpacity } from "react-native";
import { useFonts } from "expo-font";
const Home = () => {
  const [validID, setValidID] = useState(false);
  const [validPwd, setValidPwd] = useState(false);

  const [borderC, setBorderC] = useState("red");
  const [fontC, setFontC] = useState("white");
  const [inputColor, setInputColor] = useState("#F7C2C1");
  const [employeeID, setEmployeeID] = useState("");
  const [employeePwd, setEmployeePwd] = useState("");

  const [fontsLoaded] = useFonts({
    RobotoBold: require("../../assets/fonts/Roboto-Bold.ttf"), // Update the path as needed
    RobotoRegular: require("../../assets/fonts/Roboto-Regular.ttf"),
  });

  const router = useRouter();
  const handleEmployeeID = (text: string) => {
    setEmployeeID(text);

    // Validate phone number (10-digit number)
    if (/^[a-zA-Z0-9]{10}$/.test(text)) {
      setValidID(true);
    } else {
      setValidID(false);
    }
  };

  const handleEmployeePwd = (text: string) => {
    setEmployeePwd(text);

    // Validate phone number (10-digit number)
    if (/^[a-zA-Z0-9]{10}$/.test(text)) {
      setValidPwd(true);
    } else {
      setValidPwd(false);
    }
  };
  const handleLoginButton = () => {
    router.replace("(home-screen)/(spo)/Home");
  };
  return (
    <View className="flex-1 bg-[#FFF8F2] justify-between p-4">
      <View className="items-center">
        <Image
          className="w-[250px] h-[300px]"
          source={images.delivery}
          resizeMode="contain"
        />

        <View className="flex-row items-left w-full ml-12">
          <Text
            style={{
              fontFamily: "RobotoBold",
              fontSize: 24,
              marginBottom: 20,
              color: "#1F2937",
            }}
          >
            Login
          </Text>
        </View>
        <View className="flex-row items-left w-full ml-12">
          <Text
            style={{ fontFamily: "RobotoBold", fontSize: 12, color: "#CD3431" }}
          >
            Employee ID
          </Text>
        </View>

        <View
          className={`flex-row items-center w-[90%] my-4 border-2 rounded-xl ml-6 mr-6 ${
            validID
              ? "border-green-500 bg-green-50 text-green-700"
              : "border-red-600/70 bg-red-50/50 text-red-700"
          }`}
        >
          <TextInput
            className="flex-1 p-3 text-xl "
            placeholder="Enter your Employee ID"
            value={employeeID}
            onChangeText={handleEmployeeID}
          />
        </View>

        <View className="flex-row items-left w-full ml-12">
          <Text
            style={{ fontFamily: "RobotoBold", fontSize: 14, color: "#CD3431" }}
          >
            Password
          </Text>
        </View>

        <View
          className={`flex-row items-center w-[90%] my-4 border-2 rounded-xl ml-6 mr-6 ${
            validPwd
              ? "border-green-500 bg-green-50 text-green-700"
              : "border-red-600/70 bg-red-50/50 text-red-700"
          }`}
        >
          <TextInput
            className="flex-1 p-3 text-xl"
            placeholder="Enter your phone number"
            onChangeText={handleEmployeePwd}
            value={employeePwd}
          />
        </View>
        {validID && validPwd ? (
          <TouchableOpacity
            className="w-[85%] bg-[#CD3431] rounded-lg p-4 mt-52 items-center"
            accessible={true}
            accessibilityLabel=""
            onPress={handleLoginButton}
          >
            <Text className="text-white text-lg font-semibold ">log in</Text>
          </TouchableOpacity>
        ) : (
          <View>
            <Text>password invalid</Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default Home;
