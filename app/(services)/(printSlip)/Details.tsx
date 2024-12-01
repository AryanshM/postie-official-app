import { View, Text } from "react-native";
import React, { useState } from "react";
import { useFonts } from "expo-font";
import { TextInput } from "react-native";
import { TouchableOpacity } from "react-native";
import { ScrollView } from "react-native";
import { useRouter } from "expo-router";
const Details = () => {
  const [editButton, setEditButton] = useState(false);
  const [editButtonText, setEditButtonText] = useState("Edit");
  const router = useRouter();
  const handleEditButtonClick = () => {
    if (editButton === false) {
      setEditButton(true);
      setEditButtonText("Save");
    } else {
      setEditButton(false);
      setEditButtonText("Edit");
    }
  };

  const handleGenerateQR = () => {
    router.replace("/(services)/(printSlip)/GenerateQR");
  };
  const response = {
    order: {
      consignment_id: 93,
      type: "document",
      created_date: "2024-11-29T09:13:08.043Z",
      created_time: "09:13:08.043",
      Amount: 55.0,
      status: false,
      service: "other",
      is_pickup: true,
    },
    sender_details: {
      id: 90,
      first_name: "Priyanshu ",
      last_name: "Tiwari ",
      pincode: 125047,
      address: "Teacher Colony,Deoria",
      city_district: "Deoria",
      state: "Uttar Pradesh",
      country: "India",
      phone_number: "9876543210",
      consignment_id: 93,
    },
    receiver_details: {
      id: 90,
      first_name: "Aarav",
      last_name: "Tiwari",
      pincode: 110096,
      address: "Teacher Colony ",
      city_district: "East Delhi",
      state: "Delhi",
      country: "India",
      phone_number: "9632147850",
      consignment_id: 93,
    },
    parcel_details: null,
    pickup_details: {
      id: 68,
      pickup_date: "2024-11-30T00:00:00Z",
      pickup_time: "10:42:00",
      pickup_amount: 20.0,
      pickup_status: false,
      consignment_id: 93,
    },
    barcode_url: null,
    qr_url: null,
    journey: null,
  };
  const consignmentID = 210866594;
  const [fontsLoaded] = useFonts({
    RobotoBold: require("../../../assets/fonts/Roboto-Bold.ttf"), // Update the paths as needed
    RobotoRegular: require("../../../assets/fonts/Roboto-Regular.ttf"),
    PoppinsRegular: require("../../../assets/fonts/Poppins-Regular.ttf"),
    PoppinsBold: require("../../../assets/fonts/Poppins-Bold.ttf"),
  });

  return (
    <View className="w-full">
      <ScrollView>
        <View
          style={{
            backgroundColor: "#F5F5F5",
          }}
        >
          <View className="flex-row items-center">
            <TouchableOpacity
              style={{ marginBottom: 23 }}
              onPress={() => {
                router.replace("/(home-screen)/(spo)/(tabs)/Home");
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

            <View className="w-full">
              <Text style={{ fontFamily: "PoppinsBold" }} className="text-xl">
                Details of the Consignment
              </Text>
            </View>
          </View>

          <View className="items-center w-full">
            <Text
              style={{ fontFamily: "PoppinsBold" }}
              className="text-xl mt-4 text-center"
            >
              {" "}
              Consignment Id - {consignmentID}
            </Text>

            <TouchableOpacity onPress={handleGenerateQR}>
              {/* generate qr details */}
              <View
                style={{
                  borderStyle: "solid",
                  borderColor: "black",
                  borderWidth: 0.5,
                  marginTop: 40,
                  width: 225,
                  height: 225,
                  backgroundColor:"white"
                }}
                className="items-center justify-center"
              >
                <Text
                  className="color-red-500 text-center text-2xl"
                  style={{
                    fontFamily: "PoppinsBold",
                  }}
                >
                  Generate QR code
                </Text>
              </View>
            </TouchableOpacity>
          </View>

          {/*Sender details */}
          <View className="bg-white" style={{marginHorizontal:20, marginVertical: 40, borderRadius:20, paddingVertical:20}}>
          <View className="w-full">
            <Text
              style={{ fontFamily: "PoppinsRegular", marginHorizontal: 35 }}
              className="text-2xl mt-4 "
            >
              Sender Details
            </Text>

            <View className="flex-row w-full ">
              <View>
                {/* First Name */}

                <Text
                  style={{ fontFamily: "PoppinsRegular", marginHorizontal: 40 }}
                  className="text-l mt-2"
                >
                  First Name
                </Text>

                <TextInput
                  className="text-xl p-3"
                  style={{
                    backgroundColor: "transparent",
                    fontFamily: "PoppinsRegular",
                    marginHorizontal: 40,
                    borderStyle: "solid",
                    borderWidth: 1,
                    borderRadius: 10,
                    borderColor: "#D3D3D3",

                  }}
                  editable={editButton}
                >
                  {/* name  */}
                  {`${response.sender_details.first_name}`}
                </TextInput>
              </View>

              <View>
                {/* second name */}
                <Text
                  style={{ fontFamily: "PoppinsRegular", marginHorizontal: 5 }}
                  className="text-l mt-2 "
                >
                  Last Name
                </Text>

                <TextInput
                  className="text-xl p-3"
                  style={{
                    backgroundColor: "transparent",
                    fontFamily: "PoppinsRegular",
                    
                    borderStyle: "solid",
                    borderWidth: 1,
                    borderRadius: 10,
                    borderColor: "#D3D3D3",
                  }}
                  editable={editButton}
                >
                  {/* name  */}
                  {`${response.sender_details.last_name}`}
                </TextInput>
              </View>
            </View>

            <Text
              style={{ fontFamily: "PoppinsRegular", marginHorizontal: 40 }}
              className="text-l mt-2 "
            >
              Address
            </Text>

            <TextInput
              className="text-xl p-3"
              style={{
                backgroundColor: "transparent",
                fontFamily: "PoppinsRegular",
                marginHorizontal: 40,
                borderStyle: "solid",
                borderWidth: 1,
                borderRadius: 10,
                borderColor: "#D3D3D3",
              }}
              editable={editButton}
            >
              {/* name  */}
              {`${response.sender_details.address}`}
            </TextInput>

            <Text
              style={{ fontFamily: "PoppinsRegular", marginHorizontal: 40 }}
              className="text-l mt-2 "
            >
              District
            </Text>

            <TextInput
              className="text-xl p-3"
              style={{
                backgroundColor: "transparent",
                fontFamily: "PoppinsRegular",
                marginHorizontal: 40,
                borderStyle: "solid",
                borderWidth: 1,
                borderRadius: 10,
                borderColor: "#D3D3D3",
              }}
              editable={editButton}
            >
              {/* name  */}
              {`${response.sender_details.city_district}`}
            </TextInput>
          </View>

          <View className="flex-row w-full">
            <View>
              {/* state */}

              <Text
                style={{ fontFamily: "PoppinsRegular", marginHorizontal: 40 }}
                className="text-l mt-2"
              >
                State
              </Text>

              <TextInput
                className="text-xl p-3"
                style={{
                  backgroundColor: "transparent",
                  fontFamily: "PoppinsRegular",
                  marginHorizontal: 40,
                  borderStyle: "solid",
                  borderWidth: 1,
                  borderRadius: 10,
                  borderColor: "#D3D3D3",
                }}
                editable={editButton}
              >
                {/* name  */}
                {`${response.sender_details.state}`}
              </TextInput>
            </View>

            <View>
              {/* pincode */}
              <Text
                style={{ fontFamily: "PoppinsRegular", marginHorizontal: 5 }}
                className="text-l mt-2 "
              >
                Pincode
              </Text>

              <TextInput
                className="text-xl p-3"
                style={{
                  backgroundColor: "transparent",
                  fontFamily: "PoppinsRegular",
                  borderStyle: "solid",
                  borderWidth: 1,
                  borderRadius: 10,
                  borderColor: "#D3D3D3",
                }}
                editable={editButton}
              >
                {/* name  */}
                {`${response.sender_details.pincode}`}
              </TextInput>
            </View>
          </View>
        </View>

        </View>
        <View className="bg-white" style={{marginHorizontal:20, marginBottom: 40, borderRadius:20, paddingVertical:20}}>
        <Text
          style={{ fontFamily: "PoppinsRegular", marginHorizontal: 35 }}
          className="text-2xl mt-4 "
        >
          Receiver Details
        </Text>

        <View className="flex-row w-full">
          <View>
            {/* First Name */}

            <Text
              style={{ fontFamily: "PoppinsRegular", marginHorizontal: 40 }}
              className="text-l mt-2"
            >
              First Name
            </Text>

            <TextInput
              className="text-xl p-3"
              style={{
                backgroundColor: "transparent",
                fontFamily: "PoppinsRegular",
                marginHorizontal: 40,
                borderStyle: "solid",
                borderWidth: 1,
                borderRadius: 10,
                borderColor: "#D3D3D3",
              }}
              editable={editButton}
            >
              {/* name  */}
              {`${response.receiver_details.first_name}`}
            </TextInput>
          </View>

          <View>
            {/* second name */}
            <Text
              style={{ fontFamily: "PoppinsRegular", marginHorizontal: 5 }}
              className="text-l mt-2 "
            >
              Last Name
            </Text>

            <TextInput
              className="text-xl p-3"
              style={{
                backgroundColor: "transparent",
                fontFamily: "PoppinsRegular",
                borderStyle: "solid",
                borderWidth: 1,
                borderRadius: 10,
                borderColor: "#D3D3D3",
              }}
              editable={editButton}
            >
              {/* name  */}
              {`${response.receiver_details.last_name}`}
            </TextInput>
          </View>
        </View>
        {/*  */}

        <Text
          style={{ fontFamily: "PoppinsRegular", marginHorizontal: 40 }}
          className="text-l mt-2 "
        >
          Address
        </Text>

        <TextInput
          className="text-xl p-3"
          style={{
            backgroundColor: "transparent",
            fontFamily: "PoppinsRegular",
            marginHorizontal: 40,
            borderStyle: "solid",
            borderWidth: 1,
            borderRadius: 10,
            borderColor: "#D3D3D3",
          }}
          editable={editButton}
        >
          {/* name  */}
          {`${response.sender_details.address}`}
        </TextInput>

        <Text
          style={{ fontFamily: "PoppinsRegular", marginHorizontal: 40 }}
          className="text-l mt-2 "
        >
          District
        </Text>

        <TextInput
          className="text-xl p-3"
          style={{
            backgroundColor: "transparent",
            fontFamily: "PoppinsRegular",
            marginHorizontal: 40,
            borderStyle: "solid",
            borderWidth: 1,
            borderRadius: 10,
            borderColor: "#D3D3D3",
          }}
          editable={editButton}
        >
          {/* name  */}
          {`${response.receiver_details.city_district}`}
        </TextInput>

        <View className="flex-row w-full">
          <View>
            {/* state */}

            <Text
              style={{ fontFamily: "PoppinsRegular", marginHorizontal: 40 }}
              className="text-l mt-2"
            >
              State
            </Text>

            <TextInput
              className="text-xl p-3"
              style={{
                backgroundColor: "transparent",
                fontFamily: "PoppinsRegular",
                marginHorizontal: 40,
                borderStyle: "solid",
                borderWidth: 1,
                borderRadius: 10,
                borderColor: "#D3D3D3",
              }}
              editable={editButton}
            >
              {/* name  */}
              {`${response.receiver_details.state}`}
            </TextInput>
          </View>

          <View>
            {/* pincode */}
            <Text
              style={{ fontFamily: "PoppinsRegular", marginHorizontal: 5 }}
              className="text-l mt-2 "
            >
              Pincode
            </Text>

            <TextInput
              className="text-xl p-3"
              style={{
                backgroundColor: "transparent",
                fontFamily: "PoppinsRegular",
                borderStyle: "solid",
                borderWidth: 1,
                borderRadius: 10,
                borderColor: "#D3D3D3",
              }}
              editable={editButton}
            >
              {/* name  */}
              {`${response.receiver_details.pincode}`}
            </TextInput>
          </View>
        </View>
        <View>
        
        
        <View className="bg-white" style={{marginHorizontal:20, marginBottom: 40, borderRadius:20, paddingVertical:20}}>
        
        </View>
          {/* contact details */}

          <Text
            style={{ fontFamily: "PoppinsRegular", marginHorizontal: 35 }}
            className="text-2xl mt-4 "
          >
            Receiver Details
          </Text>
          <Text
            style={{ fontFamily: "PoppinsRegular", marginHorizontal: 40 }}
            className="text-l mt-2 "
          >
            Sender Phone Number
          </Text>

          <TextInput
            className="text-xl p-3"
            style={{
              backgroundColor: "transparent",
              fontFamily: "PoppinsRegular",
              marginHorizontal: 40,
              borderStyle: "solid",
              borderWidth: 1,
              borderRadius: 10,
              borderColor: "#D3D3D3",
            }}
            editable={editButton}
          >
            {/* name  */}
            {`${response.sender_details.phone_number}`}
          </TextInput>

          <Text
            style={{ fontFamily: "PoppinsRegular", marginHorizontal: 40 }}
            className="text-l mt-2 "
          >
            Receiver Phone Number
          </Text>

          <TextInput
            className="text-xl p-3"
            style={{
              backgroundColor: "transparent",
              fontFamily: "PoppinsRegular",
              marginHorizontal: 40,
              borderStyle: "solid",
              borderWidth: 1,
              borderRadius: 10,
              borderColor: "#D3D3D3",
            }}
            editable={editButton}
          >
            {/* name  */}
            {`${response.receiver_details.phone_number}`}
          </TextInput>
        </View>
        </View>
        {/*  */}
        {/* Package details */}
        <View className="bg-white" style={{marginHorizontal:20, marginBottom: 40, borderRadius:20, paddingVertical:20}}>
        
        <Text
          style={{ fontFamily: "PoppinsRegular", marginHorizontal: 35 }}
          className="text-2xl mt-4 "
        >
          Receiver Details
        </Text>
        <Text
          style={{ fontFamily: "PoppinsRegular", marginHorizontal: 40 }}
          className="text-l mt-2 "
        >
          Item Type
        </Text>

        <TextInput
          className="text-xl p-3"
          style={{
            backgroundColor: "transparent",
            fontFamily: "PoppinsRegular",
            marginHorizontal: 40,
            borderStyle: "solid",
            borderWidth: 1,
            borderRadius: 10,
            borderColor: "#D3D3D3",
          }}
          editable={editButton}
        >
          {/* name  */}
          {`${response.order.type}`}
        </TextInput>

        <Text
          style={{ fontFamily: "PoppinsRegular", marginHorizontal: 40 }}
          className="text-l mt-2 "
        >
          Service Type
        </Text>

        <TextInput
          className="text-xl p-3 "
          style={{
            fontFamily: "PoppinsRegular",
            marginHorizontal: 40,
            borderStyle: "solid",
            borderWidth: 1,
            borderRadius: 10,
            borderColor: "#D3D3D3",
          }}
          editable={editButton}
        >
          {/* name  */}
          {`${response.order.service}`}
        </TextInput>
        <View
          style={{
            height: 40,
          }}
        ></View>
        </View>
      </ScrollView>

      {/* EDIT BUTTON */}

      <View
        style={{
          position: "absolute",
          right: 20,
          bottom: 30,
        }}
      >
        <TouchableOpacity onPress={handleEditButtonClick}>
          <View
            style={{
              width: 120,
              height: 50,
              borderRadius: 15,
            }}
            className="bg-[#CD3431] items-center justify-center"
          >
            <Text
              style={{ color: "white", fontFamily: "PoppinsBold" }}
              className="text-xl text-center"
            >
              {editButtonText}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Details;
