import { View, Text, ScrollView, Image, TouchableOpacity } from "react-native";
import React, { useState } from "react";
import Headers from "@/components/Headers";
import { useRouter } from "expo-router";
import ResolvedComplaints from "./Resolved";
import UnresolvedComplaints from "./UnResolved";
import resolvedIcon from "./resolvedIcon.png";
import ComplaintCard from "./ComplaintCard";
import unresolvedIcon from "./unresolvedIcon.png";
import { useFonts } from "expo-font";

const ListOfComplaints = () => {

  
  const router = useRouter();
  const [active, setActive] = useState("unresolved");

  const response = {
    pending_complains: [
      {
        complain_id: 77136510,
        consignment_id: 10976809,
        created_on: "2024-12-11T06:06:52.932617Z",
        complain: "Not received",
        status: "pending",
      },
      {
        complain_id: 52690107,
        consignment_id: 93822048,
        created_on: "2024-12-11T10:18:28.010364Z",
        complain: "Last time I saw my article in HPO but then got lost",
        status: "pending",
      },
    ],
    resolved_complains: [
      {
        complain_id: 98234105,
        consignment_id: 73210098,
        created_on: "2024-12-10T15:30:25.612617Z",
        resolved_on: "2024-12-11T10:00:00.000000Z",
        complain: "Delayed delivery, resolved by contacting sender",
        status: "resolved",
      },
      {
        complain_id: 82736409,
        consignment_id: 61820347,
        created_on: "2024-12-09T09:22:14.810123Z",
        resolved_on: "2024-12-11T11:30:00.000000Z",
        complain: "Damaged packaging, compensation provided",
        status: "resolved",
      },
    ],
    transferred_complains: [
      {
        complain_id: 34567218,
        consignment_id: 41289674,
        created_on: "2024-12-10T08:45:00.923124Z",
        transferred_on: "2024-12-11T09:15:00.000000Z",
        complain: "Address incorrect, transferred to Delhi NSH for update",
        status: "transferred",
      },
      {
        complain_id: 21938476,
        consignment_id: 58291437,
        created_on: "2024-12-09T11:15:40.123512Z",
        transferred_on: "2024-12-11T13:00:00.000000Z",
        complain: "Held at customs, transferred to international desk",
        status: "transferred",
      },
    ],
  };

  const complaints =
    active === "pending"
      ? response.pending_complains
      : active === "resolved"
      ? response.resolved_complains
      : response.transferred_complains;

  return (
    <ScrollView
      contentContainerStyle={{ alignItems: "center" }}
      className="bg-screenBackgroundColor flex-1 px-4"
    >
      <View className="flex-1 bg-screenBackgroundColor px-4">
        <Headers
          heading="Complaints"
          back={() => router.replace("/(home-screen)/(postman)/(tabs)/Home")}
        />
        <View className="flex-row items-center justify-center">
          {/* Unresolved Complaints */}
          <TouchableOpacity
            onPress={() => setActive("unresolved")}
          >
            <View style={{ alignItems: "center" }} className="m-6 p-6">
              <Image source={unresolvedIcon} style={{ width: 30, height: 30 }} />
              <Text style={{ fontFamily: "PoppinsRegular" }}>Unresolved</Text>
              <Text style={{ fontFamily: "PoppinsRegular" }}>Complaints</Text>
              <View
                style={{
                  width: active === "unresolved" ? "70%" : "0%",
                  height: "3%",
                  backgroundColor: "red",
                  marginVertical: 4,
                }}
              />
            </View>
          </TouchableOpacity>

          {/* Resolved Complaints */}
          <TouchableOpacity
            onPress={() => setActive("resolved")}
          >
            <View style={{ alignItems: "center" }} className="m-6 p-6">
              <Image source={resolvedIcon} style={{ width: 30, height: 30 }} />
              <Text style={{ fontFamily: "PoppinsRegular" }}>Resolved</Text>
              <Text style={{ fontFamily: "PoppinsRegular" }}>Complaints</Text>
              <View
                style={{
                  width: active === "resolved" ? "70%" : "0%",
                  height: "3%",
                  backgroundColor: "red",
                  marginVertical: 4,
                }}
              />
            </View>
          </TouchableOpacity>
        </View>

        {/* Conditional Rendering of Complaints */}
        {complaints.length > 0 ? (
          complaints.map((complaint) => (
            <ComplaintCard
              key={complaint.complain_id}
              complaintId={complaint.complain_id}
              consignmentId={complaint.consignment_id}
              createdOn={complaint.created_on}
              status={complaint.status}
            />
          ))
        ) : (
          <Text style={{ textAlign: "center", color: "#666" }}>No complaints to display.</Text>
        )}
      </View>
    </ScrollView>
  );
};

export default ListOfComplaints;
