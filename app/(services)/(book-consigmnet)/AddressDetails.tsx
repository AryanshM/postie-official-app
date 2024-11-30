import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from "react-native";
import React, { useState } from "react";
import ProgreessConsigment from "@/components/ProgreessConsigment";
import InputField from "@/components/InputField";
import { useRouter } from "expo-router";
import { useSelector } from "react-redux";
import MovingButton from "@/components/MovingButton";

export default function AddressDetails() {
  const { width } = Dimensions.get("window");
  const isTablet = width > 600; // Check if the device is a tablet

  const { data } = useSelector((state: any) => state.userData);

  const [addressDetails, setAddressDetails] = useState({
    phone_number: `${data?.phone_number || ""}`,
    first_name: `${data?.data?.first_name || ""}`,
    last_name: `${data?.data?.last_name || ""}`,
    email: `${data?.data?.Email || ""}`,
    state: `${data?.data?.state || ""}`,
    pincode: `${data?.data?.pincode || ""}`,
    country: "India",
    city_district: `${data?.data?.city_district || ""}`,
    address_details: `${data?.data?.address_details || ""}`,
  });

  const router = useRouter();

  const moveToBack = () => {
    router.push("/(services)/(book-consigmnet)/ArticleDetails");
  };

  const moveToNext = () => {
    router.push("/(services)/(book-consigmnet)/ReceiverDetails");
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
      <View className="flex-1 bg-screenBackgroundColor px-4">
        {/* Header */}
        <ProgreessConsigment
          currentSteps={2}
          heading=" Sender Address Details"
          subheading="Please provide sender details"
        />

        {/* Basic Details Card */}
        <View className="p-5 mt-8 mb-3 bg-white rounded-lg shadow-lg">
          <Text className="font-semibold text-lg mb-4">Basic Details</Text>
          <View className="flex-row gap-4">
            <InputField
              className="flex-1"
              heading={"First Name"}
              value={addressDetails.first_name}
              onChangeText={(text: string) =>
                setAddressDetails({ ...addressDetails, first_name: text })
              }
            />
            <InputField
              className="flex-1"
              heading={"Last Name"}
              value={addressDetails.last_name}
              onChangeText={(text: string) =>
                setAddressDetails({ ...addressDetails, last_name: text })
              }
            />
          </View>
        </View>

        {/* Contact Info Card */}
        <View className="p-5 mb-3 bg-white rounded-lg shadow-md">
          <Text className="font-semibold text-lg mb-4">
            Contact Information
          </Text>
          <InputField
            className="mb-4"
            heading={"Email"}
            value={addressDetails.email}
            onChangeText={(text: string) =>
              setAddressDetails({ ...addressDetails, email: text })
            }
          />
          <InputField
            className="mb-4"
            heading={"Phone Number"}
            value={addressDetails.phone_number}
            onChangeText={(text: string) =>
              setAddressDetails({ ...addressDetails, phone_number: text })
            }
          />
        </View>

        {/* Address Details Card */}
        <View className="p-5 mb-5 bg-white rounded-lg shadow-md">
          <Text className="font-semibold text-lg mb-4">Address Details</Text>
          <InputField
            className="mb-4"
            heading={"Address"}
            value={addressDetails.address_details}
            onChangeText={(text: string) =>
              setAddressDetails({ ...addressDetails, address_details: text })
            }
          />
          <InputField
            className="mb-4"
            heading={"District"}
            value={addressDetails.city_district}
            onChangeText={(text: string) =>
              setAddressDetails({ ...addressDetails, city_district: text })
            }
          />
          <View className="flex-row gap-4 mb-4">
            <InputField
              className="flex-1"
              heading={"State"}
              value={addressDetails.state}
              onChangeText={(text: string) =>
                setAddressDetails({ ...addressDetails, state: text })
              }
            />
            <InputField
              className="flex-1"
              heading={"Pincode"}
              value={addressDetails.pincode}
              onChangeText={(text: string) =>
                setAddressDetails({ ...addressDetails, pincode: text })
              }
            />
          </View>
          <InputField
            className="mb-4"
            heading={"Country"}
            value={addressDetails.country}
            onChangeText={(text: string) =>
              setAddressDetails({ ...addressDetails, country: text })
            }
          />
        </View>

        {/* Action Buttons */}
        <MovingButton moveToBack={moveToBack} moveToNext={moveToNext} />
      </View>
    </ScrollView>
  );
}
