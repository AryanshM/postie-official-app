import { View, Text, Image, TextInput, TouchableOpacity, Alert } from "react-native";
import React, { useState } from "react";
import { useFonts } from "expo-font";
import { useRouter } from "expo-router";
import { icons, images } from "@/constants";
import { Ionicons } from "@expo/vector-icons";
import api from "@/hooks/api/retrievToken";
import Headers from "@/components/Headers";
import LottieView from "lottie-react-native";

const Create = () => {
  const [loading , setLoading] = useState(false);
  
  
  const router = useRouter();
  const handleCreateCartonScreen = async() => {
    setLoading(true)
    try {
      const response = await api.post("/employee/create_container/")
      if(response.status === 200){
        console.log(response?.data?.container_id)
        router.push({
          pathname:"/(services)/(create-carton)/Scan",
          params:{
            "CartonId" : JSON.stringify(response?.data?.container_id)
          }
        })
      }
      
    } catch (error) {
      Alert.alert("Error","Error in creating Carton")
      console.log("Error while creating Carton",error)
      
    }finally{
      setLoading(false)
    }
    
  }
  

  
  return (
    <View className="flex-1 bg-[#F8FAFC] px-4">
      <Headers
      heading="Create Carton"
      back={()=>router.back()}
      />

      {/* Search Bar */}
      <View className="bg-white px-3 py-1 rounded-md shadow-md mb-6 mt-7 gap-2 flex-row items-center">
      <Ionicons name="search-outline" size={22} className="mb-1" color="#999" />
        <TextInput
          className="flex-1 text-base text-[#333]"
          placeholder="Search cartons by ID"
          placeholderTextColor="#999"
          
          
        />
      </View>

      {/* Illustration and Text */}
      <View className="items-center mb-8">
        <Text
          className="text-lg text-center mb-1"
         
        >
          Easily create new cartons
        </Text>
        <Text
          className="text-sm text-center text-[#999] mb-4 px-4"
          style={{ fontFamily: "PoppinsRegular" }}
        >
          Click the button below to create a new carton for today’s consignment.
        </Text>

        <Image
          source={images.createIllustration}
          style={{ width: "100%", height: 200, resizeMode: "contain" }}
        />
       
      </View>
      {/* <LottieView
          source={ require("../../../assets/images/orderCompletion.json")}
          autoPlay
          loop
          style={{
            marginBottom: 60,
            width:  300,
            height:  300,
            backgroundColor: "transparent",
          }}
        /> */}

     

      {/* New Carton Button */}
      <TouchableOpacity
        onPress={handleCreateCartonScreen}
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
          
        >
          {loading? "Creating Cartoon ...." :"+ Create New Carton"}
          
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default Create;
