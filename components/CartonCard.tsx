import { View, Text, Image } from "react-native";
import React from "react";
import { icons } from "@/constants";
import { useFonts } from "expo-font";
 
const CartonCard = ({ cartonID, to, totalConsignment, date }) => {

  const [fontsLoaded] = useFonts({
        RobotoBold: require("../assets/fonts/Roboto-Bold.ttf"),
        RobotoRegular: require("../assets/fonts/Roboto-Regular.ttf"),
        PoppinsRegular: require("../assets/fonts/Poppins-Regular.ttf"),
        PoppinsBold: require("../assets/fonts/Poppins-Bold.ttf"),
        });
  return (
    <View
      style={{
        backgroundColor: "white",
        marginVertical: 10,
        paddingVertical: 20,
        height: "12%",
      }}
    >
      <View className="flex-row">
        <View
          style={{
            
            height: "100%",
            width: "30%",
            
          }}
        >
          <Image
            source={icons.cartonIcon}
            style={{ height: "100%", width:"100%" }}
            resizeMode="contain"
          />
        </View>
        <View>
                <View>
                        <Text className="text-xl" style={{fontFamily: "PoppinsRegular"}}>Carton ID : {cartonID}</Text>
                </View>
                <View >
                        <Text style={{fontFamily: "PoppinsRegular"}}>To : {to}</Text>
                </View>

                <View className = "flex-row">
                        <Text style={{fontFamily: "PoppinsRegular"}}>Consignments: {totalConsignment}</Text>
                        <Text> | </Text>
                        <Text style={{fontFamily: "PoppinsRegular"}}>Date : {date}</Text>

                </View>
        </View>
      </View>
    </View>
    
  );
};

export default CartonCard;
