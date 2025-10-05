import { Stack } from "expo-router";
import React from "react";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        headerTitleStyle: {
          color: "red",
        },
      }}
    >
      <Stack.Screen name="(tabs)" />

      {/* <Stack.Screen
        name="index"
        options={{
          title: "Trang chủ",
          headerShown: true,
        }}
      /> */}

      <Stack.Screen
        name="details"
        options={{
          title: "Chi tiết",
          headerShown: true,
        }}
      />
    </Stack>
  );
}
