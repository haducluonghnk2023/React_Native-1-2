import { Link, useRouter } from "expo-router";
import React from "react";
import { Button, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function DetailsScreen() {
  const router = useRouter();
  return (
    <SafeAreaView>
      <Text>Đây là màn hình Details</Text>
      <Button title="Go back" onPress={() => router.back()} />
    </SafeAreaView>
  );
}
