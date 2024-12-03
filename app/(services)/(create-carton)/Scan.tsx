import React, { useState, useEffect } from "react";
import { View, Text, Button, StyleSheet, ScrollView } from "react-native";
import {
  BarcodeScanningResult,
  Camera,
  CameraView,
  useCameraPermissions,
} from "expo-camera";
import { TouchableOpacity } from "react-native";
import { Alert } from "react-native";
import { useRouter } from "expo-router";
import { useFonts } from "expo-font";
import CartonCard from "@/components/CartonCard";

export default function Scan() {
  const router = useRouter();
  const [permission, requestPermission] = useCameraPermissions();
  const [scanningEnabled, setScanningEnabled] = useState(true);
  const [qrResult, setqrResult] = useState("");
  const [qrResultScanned, setqrResultScanned] = useState(false);
  const [qrResponses, setQrResponses] = useState<string[]>([]);

  const [fontsLoaded] = useFonts({
    RobotoBold: require("../../../assets/fonts/Roboto-Bold.ttf"), // Update the paths as needed
    RobotoRegular: require("../../../assets/fonts/Roboto-Regular.ttf"),
    PoppinsRegular: require("../../../assets/fonts/Poppins-Regular.ttf"),
    PoppinsBold: require("../../../assets/fonts/Poppins-Bold.ttf"),
  });
  // add qr to the list whenever a new qr is added
  async function onBarcodeScanned({ data }: BarcodeScanningResult) {
    if (!scanningEnabled) return;

    setScanningEnabled(false); // Disable scanning to prevent multiple scans
    try {
      console.log(data);

      // Check if the QR code already exists before updating the state
      setQrResponses((prev) => {
        if (!prev.includes(data)) {
          return [...prev, data];
        }
        return prev; // No updates for duplicates
      });

      // Check for duplicates after the state update
      setqrResultScanned(true);
      setqrResult(data);

      if (qrResponses.includes(data)) {
        Alert.alert("Duplicate", "This QR code has already been scanned.", [
          { text: "OK", onPress: () => setScanningEnabled(true) },
        ]);
      } else {
        setTimeout(() => {
          setScanningEnabled(true);
        }, 2000); // Re-enable scanning after a successful scan
      }
    } catch (error) {
      Alert.alert("Error", "Failed to validate ticket. Please try again.", [
        { text: "OK", onPress: () => setScanningEnabled(true) },
      ]);
    }
  }

  if (!permission) {
    return (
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
        <Text className="text-xl w-full" style={{ fontFamily: "PoppinsBold" }}>
          Cartons
        </Text>
      </View>
    );
  }

  if (!permission.granted) {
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
          <Text
            className="text-xl w-full"
            style={{ fontFamily: "PoppinsBold" }}
          >
            Cartons
          </Text>
        </View>
        <View>
          <Text>Camera Access is required to scan tickets</Text>
          <TouchableOpacity onPress={requestPermission}>
            Allow Camera Access
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={{ alignItems: "center" }}>
      <View className="flex-row items-center" style={{ marginLeft: 30 }}>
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
        <Text className="text-xl w-full" style={{ fontFamily: "PoppinsBold" }}>
          Cartons
        </Text>
      </View>

      <Text
        className="text-xl w-full text-center"
        style={{ fontFamily: "PoppinsBold", marginBottom: 30 }}
      >
        Scan QR Code
      </Text>

      <CameraView
        style={{ height: 300, width: 300, borderRadius: 40 }}
        facing="back"
        onBarcodeScanned={onBarcodeScanned}
        barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
      ></CameraView>

      <View>
        {qrResultScanned ? (
          <Text
            className="text-xl text-center"
            style={{
              fontFamily: "PoppinsBold",
              marginHorizontal: 30,
              marginVertical: 30,
              color: "#15803d",
            }}
          >
            QR RESULT : {qrResult}
          </Text>
        ) : (
          <Text
            className="text-xl text-center"
            style={{
              fontFamily: "PoppinsBold",
              marginHorizontal: 30,
              marginVertical: 30,
              color: "#dc2626",
            }}
          >
            {" "}
            PLACE QR INFRONT OF CAMERA TO SCAN{" "}
          </Text>
        )}
      </View>

      <ScrollView>
        <Text>Scanned QR List:</Text>
        {qrResponses.length > 0 ? (
          qrResponses
            .slice()
            .reverse()
            .map((qr, index) => (
              <View
                className=""
                style={{
                  borderWidth: 1,
                  borderColor: "black",
                  margin: 2,
                  padding: 20,
                  backgroundColor: "white",
                  marginHorizontal: 20,
                  borderRadius: 20,
                }}
              >
                <Text style={{ fontFamily: "PoppinsRegular" }} key={index}>
                  {index + 1} : {qr}
                </Text>
              </View>
            ))
        ) : (
          <Text>No QR codes scanned yet.</Text>
        )}
        <View
          style={{
            height: 30,
          }}
        ></View>
      </ScrollView>
      <View
        style={{
          position: "absolute",
          right: 20,
          bottom: 20,
        }}
      >
        <TouchableOpacity
          onPress={() => {
            router.replace("/(services)/(create-carton)/Next");
          }}
        >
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
              Next
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
