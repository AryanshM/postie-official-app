import React from "react";
import { Image } from "react-native";
import { Tabs } from "expo-router";
import icons from "../../../../constants/icons";
const _layout = () => {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused }) => {
          let iconSource;

          // Assign different icons based on the tab name
          if (route.name === "Home") {
            iconSource = focused ? icons.homeActive : icons.homeInactive;
          } else if (route.name === "CreatePackage") {
            iconSource = focused
              ? icons.createPackageActive
              : icons.createPackageInactive;
          } else if (route.name === "MyCartons") {
            iconSource = focused
              ? icons.myCartonActive
              : icons.myCartonInactive;
          } else if (route.name === "MyProfile") {
            iconSource = focused
              ? icons.myProfileActive
              : icons.myProfileInactive;
          }

          return (
            <Image
              source={iconSource}
              style={{
                width: 24,
                height: 24,
                tintColor: focused ? "tomato" : "gray",
              }}
              resizeMode="contain"
            />
          );
        },
        tabBarActiveTintColor: "tomato",
        tabBarInactiveTintColor: "gray",
      })}
    >
      <Tabs.Screen
        name="Home"
        options={{
          tabBarLabel: "Home",
        }}
      />
      <Tabs.Screen
        name="CreatePackage"
        options={{
          tabBarLabel: "Create Package",
        }}
      />
      <Tabs.Screen
        name="MyCartons"
        options={{
          tabBarLabel: "My Cartons",
        }}
      />
      <Tabs.Screen
        name="MyProfile"
        options={{
          tabBarLabel: "My Profile",
        }}
      />
    </Tabs>
  );
};

export default _layout;
