import React from "react";
import { View, Text, Pressable, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, Redirect } from "expo-router";
import { useWatermelonTheme } from "@/theme";
import { useAuthStore } from "../../src/stores/authStore";

export default function WelcomeScreen() {
  const router = useRouter();
  const { isDark } = useWatermelonTheme();
  const { isAuthenticated, isHydrated } = useAuthStore();

  if (isHydrated && isAuthenticated) {
    return <Redirect href="/(tabs)" />;
  }

  return (
    <SafeAreaView
      edges={["top", "bottom", "left", "right"]}
      style={{
        flex: 1,
        backgroundColor: isDark ? "#090D16" : "#FFFFFF",
      }}
    >
      <View className="flex-1 justify-between px-6 pt-12 pb-8">
        {/* Top Minimal Brand Block */}
        <View>
          <Image
            source={require("../../assets/images/icon.png")}
            className="w-14 h-14 rounded-2xl mb-6"
            resizeMode="cover"
          />

          <Text
            style={{ color: isDark ? "#F8FAFC" : "#0F172A" }}
            className="text-3xl font-bold tracking-tight mb-2.5"
          >
            MatrixSplit
          </Text>

          <Text
            style={{ color: isDark ? "#94A3B8" : "#64748B" }}
            className="text-base leading-6 max-w-[300px]"
          >
            Split shared expenses with friends and settle balances without the math.
          </Text>

          {/* Quiet Minimalist Features */}
          <View className="mt-10 gap-4">
            <View className="flex-row items-center">
              <Ionicons
                name="checkmark-circle-outline"
                size={20}
                color="#10B981"
                style={{ marginRight: 12 }}
              />
              <Text
                style={{ color: isDark ? "#CBD5E1" : "#334155" }}
                className="text-sm font-medium"
              >
                Equal, exact, or percentage splits
              </Text>
            </View>

            <View className="flex-row items-center">
              <Ionicons
                name="checkmark-circle-outline"
                size={20}
                color="#10B981"
                style={{ marginRight: 12 }}
              />
              <Text
                style={{ color: isDark ? "#CBD5E1" : "#334155" }}
                className="text-sm font-medium"
              >
                Automatic debt simplification
              </Text>
            </View>

            <View className="flex-row items-center">
              <Ionicons
                name="checkmark-circle-outline"
                size={20}
                color="#10B981"
                style={{ marginRight: 12 }}
              />
              <Text
                style={{ color: isDark ? "#CBD5E1" : "#334155" }}
                className="text-sm font-medium"
              >
                Live group sync across devices
              </Text>
            </View>
          </View>
        </View>

        {/* Bottom Actions — Always Visible */}
        <View className="w-full gap-3">
          <Pressable
            onPress={() => router.push("/(auth)/signup")}
            style={({ pressed }) => ({
              backgroundColor: pressed ? "#059669" : "#10B981",
              transform: [{ scale: pressed ? 0.99 : 1 }],
            })}
            className="h-13 rounded-xl items-center justify-center py-3.5"
          >
            <Text
              style={{ color: "#FFFFFF" }}
              className="text-base font-semibold"
            >
              Get started
            </Text>
          </Pressable>

          <Pressable
            onPress={() => router.push("/(auth)/login")}
            style={({ pressed }) => ({
              backgroundColor: isDark ? "#111827" : "#F8FAFC",
              borderColor: isDark ? "#1F2937" : "#CBD5E1",
              borderWidth: 1,
              opacity: pressed ? 0.8 : 1,
            })}
            className="h-13 rounded-xl items-center justify-center py-3.5"
          >
            <Text
              style={{ color: isDark ? "#F8FAFC" : "#0F172A" }}
              className="text-base font-semibold"
            >
              Sign in
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
