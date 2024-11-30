import {
  View,
  Text,
  TouchableOpacity,
  Platform,
  Switch,
  ScrollView,
} from "react-native";
import React, { useState } from "react";
import ProgreessConsigment from "@/components/ProgreessConsigment";
import { useRouter } from "expo-router";
import DateTimePicker from "@react-native-community/datetimepicker";
import MovingButton from "@/components/MovingButton";

export default function RequestPickup() {
  const [pickUpDetails, setPickUpDetails] = useState({
    date: new Date().toLocaleDateString(),
    time: new Date().toLocaleTimeString(),
  });
  const [showPickupOptions, setShowPickupOptions] = useState(true);
  const [mode, setMode] = useState<"date" | "time">("date");
  const [show, setShow] = useState(false);

  const router = useRouter();

  const onDateChange = (event: any, selectedDate: any) => {
    const date = selectedDate || new Date();
    setShow(false);
    if (selectedDate) {
      setPickUpDetails({ ...pickUpDetails, date: date.toLocaleDateString() });
    }
  };

  const onTimeChange = (event: any, selectedTime: any) => {
    const time = selectedTime || new Date();
    setShow(false);
    if (selectedTime) {
      setPickUpDetails({ ...pickUpDetails, time: time.toLocaleTimeString() });
    }
  };

  const showMode = (currentMode: "date" | "time") => {
    setShow(true);
    setMode(currentMode);
  };

  const moveToBack = () => {
    router.push("/(services)/(book-consigmnet)/ReceiverDetails");
  };

  const moveToNext = () => {
    router.push("/(services)/(book-consigmnet)/ItemDetais");
  };

  return (
    <View className="flex-1 bg-screenBackgroundColor px-4 py-2">
      {/* Header */}
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <ProgreessConsigment
          currentSteps={3}
          heading="Schedule Pickup"
          subheading="Choose Pickup or Drop Off at Your Nearest Post Office"
        />

        {/* Pickup Option Toggle */}
        <View className="bg-white rounded-lg shadow-md mt-10 p-5 mb-4">
          <Text className="text-lg font-semibold mb-3 text-[#212121]">
            Do you want to schedule a pickup?
          </Text>
          <Switch
            value={showPickupOptions}
            onValueChange={(value) => setShowPickupOptions(value)}
            thumbColor={showPickupOptions ? "#ffffff" : "#f4f3f4"}
            trackColor={{ false: "#767577", true: "#4CAF50" }}
          />
        </View>

        {showPickupOptions && (
          <View className="bg-white rounded-lg shadow-md p-5 mb-4">
            <Text className="text-lg font-semibold text-[#212121] mb-3">
              Pickup Details
            </Text>

            {/* Date Picker */}
            <TouchableOpacity onPress={() => showMode("date")} className="mb-6">
              <Text className="text-sm text-[#333] font-semibold mb-2">
                Select Date
              </Text>
              <Text className="text-lg text-[#212121] border border-gray-300 rounded-lg p-3 bg-white">
                {pickUpDetails.date}
              </Text>
            </TouchableOpacity>

            {/* Time Picker */}
            <TouchableOpacity onPress={() => showMode("time")} className="mb-6">
              <Text className="text-sm text-[#333] font-semibold mb-2">
                Select Time
              </Text>
              <Text className="text-lg text-[#212121] border border-gray-300 rounded-lg p-3 bg-white">
                {pickUpDetails.time}
              </Text>
            </TouchableOpacity>
          </View>
        )}

        {show && (
          <DateTimePicker
            testID="dateTimePicker"
            value={new Date()}
            mode={mode}
            is24Hour={true}
            display="default"
            onChange={mode === "date" ? onDateChange : onTimeChange}
          />
        )}

        {/* Note Section */}
        <View className="  p-5 mb-6">
          <Text className="text-primaryColor font-bold text-sm mb-2">
            Note :{" "}
            <Text className="text-gray-600/60">
              Pickup charge of Rs.50/- will be applied for any order with a
              total tariff below Rs.500/- inclusive of all taxes. Pickup will be
              free for orders with a total tariff above Rs.500/- inclusive of
              all taxes.
            </Text>
          </Text>
        </View>
      </ScrollView>

      {/* Navigation Buttons */}
      <MovingButton moveToBack={moveToBack} moveToNext={moveToNext} />
    </View>
  );
}
