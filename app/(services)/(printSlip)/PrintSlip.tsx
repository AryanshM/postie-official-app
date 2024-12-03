import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import React from "react";
import { useFonts } from "expo-font";
import { useRouter } from "expo-router";
import { images } from "@/constants";
import Ionicons from "@expo/vector-icons/Ionicons";
import api from "@/hooks/api/retrievToken";
import * as SecureStore from "expo-secure-store";
import InputField from "@/components/InputField";

const PrintSlip = () => {
  const [consignmentID, setConsignmentID] = React.useState(" ");
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);

  const handleNext = async () => {
    setLoading(true);
    try {
      const response = await api.post("/employee/get_consignment_details/", {
        consignment_id: Number(consignmentID),
      });
      if (response.status === 200) {
        setConsignmentID("");
        router.push({
          pathname: "/(services)/(printSlip)/Details",
          params: {
            ...response.data,
            qrCode: JSON.stringify(response.data.qr_url),
            order: JSON.stringify(response.data.order),
            sender_details: JSON.stringify(response.data.sender_details),
            receiver_details: JSON.stringify(response.data.receiver_details),
          },
        });
      } else {
        console.log("Error in printSlip handleNext", response.data.message);
      }
    } catch (error) {
      if (error instanceof Error) {
        console.log("Error in printSlip handleNext", error.message);
      } else {
        console.log("Error in printSlip handleNext", error);
      }
      Alert.alert("Error", "Invalid Consignment ID");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-[#F8FAFC]">
      {/* Hero Image */}
      <Image
        source={images.printSlipImage}
        style={{
          resizeMode: "contain",
          alignSelf: "center",
        }}
        className="w-[100%] h-[300px] mt-6 "
      />

      {/* Header Text */}
      <View className="items-center mt-6 px-6">
        <Text
          className="text-2xl font-bold text-[#333] text-center"
          style={{ fontFamily: "PoppinsBold" }}
        >
          Ready to Serve You!
        </Text>
        <Text
          className="text-lg text-[#555] text-center mt-2"
          style={{ fontFamily: "PoppinsRegular" }}
        >
          Enter your consignment ID below to proceed.
        </Text>
      </View>

      {/* Input Section */}
      <View className="items-center mt-8">
        <View className="flex1 items-center p-2 w-[90%]">
          <TextInput
            className="border border-gray-200 bg-[#F9F9F9] rounded-lg py-3 px-3 text-lg shadow-2xl w-full"
            placeholder="Enter Consignment ID"
            placeholderTextColor="#C4bfb6"
            value={consignmentID}
            onChangeText={(text) => setConsignmentID(text)}
            editable={!loading}
            multiline={false}
          />
        </View>

        {/* Next Button */}
        <TouchableOpacity
          onPress={handleNext}
          className="w-[40%] py-3 bg-primaryColor rounded-lg items-center mt-6"
        >
          <Text className="text-white mt-1 text-lg">
            {loading ? (
              "Loading..."
            ) : (
              "Next"
            )}
          </Text>
        </TouchableOpacity>
      </View>

      {/* OR Section */}
      <View className="items-center mt-8">
        <Text className="text-lg text-[#777]">OR</Text>

        {/* Create New Consignment */}
        <TouchableOpacity
          onPress={() => {
            router.replace("/(services)/(book-consigmnet)/ArticleDetails");
          }}
          className="mt-6"
        >
          <Text className="text-lg text-[#CD3431] underline">
            Create New Consignment →
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default PrintSlip;
