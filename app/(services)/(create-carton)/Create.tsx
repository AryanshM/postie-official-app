import { View, Text, Image, TextInput, TouchableOpacity, Alert } from "react-native";
import React, { useState } from "react";
import { useFonts } from "expo-font";
import { useRouter } from "expo-router";
import { icons, images } from "@/constants";
import { Ionicons } from "@expo/vector-icons";
import api from "@/hooks/api/retrievToken";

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
         
        >
          Create Cartons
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
        <Ionicons name="search-outline" size={22} className="mb-1" color="#999" />
        <TextInput
          className="ml-3 flex-1  text-base"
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

      {/* Highlight Section */}
      <View
        className="w-full py-5 px-6 rounded-lg"
        style={{
          backgroundColor: "#FFF",
          shadowColor: "#000",
          shadowOpacity: 0.05,
          shadowRadius: 8,
          elevation: 3,
        }}
      >
        <Text
          className="text-base text-center mb-1"
          
        >
          Manage your cartons efficiently
        </Text>
        <Text
          className="text-sm text-center text-[#777]"
          style={{ fontFamily: "PoppinsRegular" }}
        >
          View, create, and manage all containers in one place.
        </Text>
      </View>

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
