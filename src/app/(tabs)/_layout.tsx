import { Tabs } from "expo-router";
import { Text } from "react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#003DA5",
        tabBarInactiveTintColor: "#888",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Argentina",
          tabBarIcon: ({ color, size }) => (
            <Text style={{ fontSize: size, color }}>🇦🇷</Text>
          ),
        }}
      />
      <Tabs.Screen
        name="spain"
        options={{
          title: "España",
          tabBarIcon: ({ color, size }) => (
            <Text style={{ fontSize: size, color }}>🇪🇸</Text>
          ),
        }}
      />
      
    </Tabs>
  );
}
