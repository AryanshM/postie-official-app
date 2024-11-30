import { View, Text, Image } from "react-native";
import React, { useState } from "react";
import { useFonts } from "expo-font";
import { TextInput } from "react-native";
import { TouchableOpacity } from "react-native";
import { ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { icons } from "@/constants";
import { images } from "@/constants";
const Create = () => {
  const [fontsLoaded] = useFonts({
    RobotoBold: require("../../../assets/fonts/Roboto-Bold.ttf"), // Update the paths as needed
    RobotoRegular: require("../../../assets/fonts/Roboto-Regular.ttf"),
    PoppinsRegular: require("../../../assets/fonts/Poppins-Regular.ttf"),
    PoppinsBold: require("../../../assets/fonts/Poppins-Bold.ttf"),
  });
  const router = useRouter();

  return (
    <View>
      <View className="flex-row items-center">
        <TouchableOpacity
          className="mb-6"
          onPress={() => {
            router.replace("/(home-screen)/(spo)/(tabs)/Home");
            console.log("back to home");
          }}
        >
          <Text
            style={{
              fontSize: 50,
              color: "#CD3431",
            }}
          >
            ←
          </Text>
        </TouchableOpacity>
        <Text className="text-xl " style={{ fontFamily: "PoppinsBold" }}>
          Cartons
        </Text>
      </View>

      {/* search button */}
      <View className="items-center">
        <View
          className="flex-row items-center"
          style={{
            backgroundColor: "white",
            paddingHorizontal: 10,
            width: 375,
            borderRadius: 30,
          }}
        >
          <Image source={icons.search} />

          <TextInput
            style={{ fontFamily: "PoppinsRegular" }}
            placeholder="Enter Consignment ID"
          />
        </View>

        <View className="items-center">
          <Text
            className="text-2xl mt-6 text-center"
            style={{ fontFamily: "PoppinsRegular" }}
          >
            For creating carton
          </Text>
          <Text
            className="text-2xl text-center"
            style={{ fontFamily: "PoppinsRegular" }}
          >
            click on New Cartons
          </Text>
        </View>

        <View className="w-full" style={{ height: 340}}>
          <Image
            style={{flex:1, resizeMode: "contain", width:"auto", margin:30}}
            source={images.createIllustration}
          >
         </Image>
          
        </View>

        <View>
          <Text className="text-2xl" style={{fontFamily: "PoppinsRegular"}}>Today’s all container at one place</Text>
        </View>
      </View>
    
      <View style={{
            position: "absolute", backgroundColor:"#CD3431", top:325, right:40, padding:20, borderRadius: 20
          }} className="flex align-center justify-center">
            <TouchableOpacity>
            <Text className="text-xl text-white" style={{fontFamily:"PoppinsBold"}}>
              + New Carton
            </Text>
         </TouchableOpacity>
          </View>
    </View>
  );
};

export default Create;
