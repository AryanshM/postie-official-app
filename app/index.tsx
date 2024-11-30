import { View, Text, Image, TextInput } from "react-native";
import React, { useEffect } from "react";
import { useRouter } from "expo-router";

const Index = () => {
  const router = useRouter();

  useEffect(() => {
    // Add a small delay to allow the root layout to mount
    const timeout = setTimeout(() => {
      // Perform navigation after a slight delay
      // router.push("/(home-screen)/(spo)/(tabs)/Home");
      router.push("/(services)/(create-carton)/Create");
    }, 200); // Adjust delay time as needed (e.g., 100ms)

    return () => clearTimeout(timeout); // Cleanup the timeout if the component is unmounted
  }, [router]);

  return (
    <View>
      <Text>Redirecting...</Text>
    </View>
  );
};

export default Index;
