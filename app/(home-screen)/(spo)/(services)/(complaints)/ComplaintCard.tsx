import React from "react";
import { View, Text } from "react-native";

const ComplaintCard = ({ complaintId, consignmentId, createdOn, status }) => {
  return (
    <View
      style={{
        backgroundColor: "#ffffff",
        padding: 15,
        marginVertical: 10,
        borderRadius: 8,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 5,
        shadowOffset: { width: 0, height: 2 },
        elevation: 2,
        borderColor: "#ddd",
        borderWidth: 1,
      }}
    >
      <Text
        style={{
          fontSize: 14,
          color: "#333",
          marginBottom: 5,
        }}
      >
        <Text style={{ fontWeight: "bold" }}>Complaint ID: </Text>
        {complaintId}
      </Text>
      <Text
        style={{
          fontSize: 14,
          color: "#333",
          marginBottom: 5,
        }}
      >
        <Text style={{ fontWeight: "bold" }}>Consignment ID: </Text>
        {consignmentId}
      </Text>
      <Text
        style={{
          fontSize: 14,
          color: "#333",
          marginBottom: 5,
        }}
      >
        <Text style={{ fontWeight: "bold" }}>Created On: </Text>
        {new Date(createdOn).toLocaleString()}
      </Text>
      <Text
        style={{
          fontSize: 14,
          color: "#333",
          marginBottom: 5,
        }}
      >
        <Text style={{ fontWeight: "bold" }}>Status: </Text>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Text>
    </View>
  );
};

export default ComplaintCard;
