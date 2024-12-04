import { View, Text, Image, TextInput, TouchableOpacity, Alert, FlatList } from "react-native";
import React, { useEffect, useState } from "react";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import api from "@/hooks/api/retrievToken";
import Headers from "@/components/Headers";
import { images } from "@/constants";
import { ActivityIndicator } from "react-native-paper";
const { width } = Dimensions.get("window").width;
const Create = () => {
  const [loading, setLoading] = useState(false);
  const [todayContainers, setTodayContainers] = useState([]);
  const [contentLoading, setContentLoading] = useState(false);
  const router = useRouter();
  const isTablet = width > 600;

  useEffect(() => {
    const fetchTodayContainers = async () => {
      setContentLoading(true);
      try {
        const response = await api.get("/employee/get_todays_container/");
        if (response.status === 200) {
          setTodayContainers(response?.data);
        }
      } catch (error: any) {
        Alert.alert("Error", "Error while fetching today's containers");
      } finally {
        setContentLoading(false);
      }
    };
    fetchTodayContainers();
  }, []);

  // Render each carton card
  const renderTodayCartons = ({ item }) => (
    <View className={`w-64 ${isTablet ? 'h-[40%]' : 'h-[50%]'} p-4 m-2 bg-white rounded-lg shadow-lg`}>
      {/* QR Image */}

      <Image
        source={{ uri: item?.qr?.qr_url }}
        className="w-full h-44 rounded-md mb-4"
        resizeMode="contain"
      />
      {/* Card Content */}
      <View className="">
        <Text className="text-lg text-center font-bold text-gray-800">
          Carton ID: {item.container_id}
        </Text>
        <Text className="text-sm text-center text-gray-600 mt-1">
          Created At: {new Date(item.created_at).toLocaleString()}
        </Text>
        <Text className="text-sm text-center text-gray-600 mt-1">
          Going To: {item.going_to}
        </Text>
        <Text className="text-sm text-center text-gray-600 mt-1">
          Consignments: {item.consignments.length}
        </Text>
      </View>
    </View>
  );

  const handleCreateCartonScreen = async () => {
    setLoading(true);
    try {
      const response = await api.post("/employee/create_container/");
      if (response.status === 200) {
        router.push({
          pathname: "/(services)/(create-carton)/Scan",
          params: {
            CartonId: JSON.stringify(response?.data?.container_id),
          },
        });
      }
    } catch (error: any) {
      Alert.alert("Error", "Error in creating Carton");
    } finally {
      setLoading(false);
    }
  };

  if(contentLoading){
    return (
      <View className="flex-1 items-center justify-center bg-gray-100 p-6">
       
        <Text className="text-gray-600 text-center mb-6">
          Loading cartons  {"  "}
          <ActivityIndicator size="small" color="#333" />
        </Text>
      </View>
    );
  }


  return (
    <View className="flex-1 bg-[#F8FAFC] px-4">
      {/* Header */}
      <Headers heading="Create Carton" back={() => router.back()} />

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
        <Ionicons
          name="search-outline"
          size={22}
          className="mb-1"
          color="#999"
        />
        <TextInput
          className="flex-1 text-base text-[#333]"
          placeholder="Search cartons by ID"
          placeholderTextColor="#999"
        />
      </View>

      {/* Illustration and Info */}
      {todayContainers.length === 0 && (
        <View className="items-center mb-8">
          <Text className="text-lg text-center mb-1">
            Easily create new cartons
          </Text>
          <Text className="text-sm text-center text-[#999] mb-4 px-4">
            Click the button below to create a new carton for today’s
            consignment.
          </Text>
          <Image
            source={images.createIllustration}
            style={{ width: "100%", height: 200, resizeMode: "contain" }}
          />
        </View>
      )}

      {/* Horizontal Scrollable Cartons List */}
      {todayContainers.length > 0 && (
        <>
          <View className="flex justify-center items-center  mb-4">
            <Text className="text-2xl font-semiBold">Todays's Cortons</Text>
          </View>
          <FlatList
            data={todayContainers}
            keyExtractor={(item) => item.container_id.toString()}
            renderItem={renderTodayCartons}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingVertical: 8,
              paddingHorizontal: 16,
            }}
          />
        </>
      )}

      {/* Create Carton Button */}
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
        <Text className="text-white text-center text-lg">
          {loading ? "Creating Carton ..." : "+ Create New Carton"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default Create;
