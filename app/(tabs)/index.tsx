import { useRouter } from "expo-router";
import React from "react";
import { Button, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const router = useRouter();
  return (
    <SafeAreaView>
      <Text>Đây là màn hình Home</Text>
      <Button title="Go to detail" onPress={() => router.push("/details")} />
    </SafeAreaView>
  );
}
