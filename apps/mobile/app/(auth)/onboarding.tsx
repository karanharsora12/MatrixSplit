import React, { useState } from "react";
import { View, Text, Pressable, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useWatermelonTheme } from "@/theme";

const slides: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle: string;
}[] = [
  {
    icon: "receipt-outline",
    title: "Track shared expenses",
    subtitle:
      "Keep trips, flatmates, and dinners organized in real-time shared ledgers.",
  },
  {
    icon: "git-network-outline",
    title: "Simplify group debts",
    subtitle:
      "Smart optimization cuts complex multi-person debts down to minimal transfers.",
  },
  {
    icon: "flash-outline",
    title: "Settle up instantly",
    subtitle:
      "Record repayments via UPI, bank transfer, or cash with live balance updates.",
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const { isDark } = useWatermelonTheme();
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide((prev) => prev + 1);
    } else {
      router.replace("/(auth)/welcome");
    }
  };

  const slide = slides[currentSlide];

  return (
    <SafeAreaView
      edges={["top", "bottom", "left", "right"]}
      style={{
        flex: 1,
        backgroundColor: isDark ? "#090D16" : "#FFFFFF",
      }}
    >
      <View className="flex-1 justify-between px-6 py-4">
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center">
            <Image
              source={require("../../assets/images/icon.png")}
              className="w-8 h-8 rounded-lg mr-2.5"
              resizeMode="cover"
            />
            <Text
              style={{ color: isDark ? "#F8FAFC" : "#0F172A" }}
              className="text-base font-bold tracking-tight"
            >
              MatrixSplit
            </Text>
          </View>

          <Pressable
            onPress={() => router.replace("/(auth)/welcome")}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            className="active:opacity-60"
          >
            <Text
              style={{ color: isDark ? "#94A3B8" : "#64748B" }}
              className="text-sm font-medium"
            >
              Skip
            </Text>
          </Pressable>
        </View>

        <View className="items-center px-3">
          <View
            style={{
              backgroundColor: isDark
                ? "rgba(16,185,129,0.12)"
                : "#ECFDF5",
            }}
            className="w-20 h-20 rounded-full items-center justify-center mb-6"
          >
            <Ionicons name={slide.icon} size={36} color="#10B981" />
          </View>

          <Text
            style={{ color: isDark ? "#F8FAFC" : "#0F172A" }}
            className="text-2xl font-bold text-center tracking-tight mb-2.5"
          >
            {slide.title}
          </Text>

          <Text
            style={{ color: isDark ? "#94A3B8" : "#64748B" }}
            className="text-sm text-center leading-6 max-w-[300px]"
          >
            {slide.subtitle}
          </Text>
        </View>

        <View className="pb-2">
          <View className="flex-row items-center justify-center mb-6">
            {slides.map((_, idx) => (
              <Pressable
                key={idx}
                onPress={() => setCurrentSlide(idx)}
                hitSlop={{ top: 10, bottom: 10, left: 6, right: 6 }}
                className="mx-1"
              >
                <View
                  style={{
                    backgroundColor:
                      idx === currentSlide
                        ? "#10B981"
                        : isDark
                        ? "#1F2937"
                        : "#E2E8F0",
                    width: idx === currentSlide ? 24 : 8,
                  }}
                  className="h-2 rounded-full"
                />
              </Pressable>
            ))}
          </View>

          <Pressable
            onPress={handleNext}
            style={({ pressed }) => ({
              backgroundColor: pressed ? "#059669" : "#10B981",
              transform: [{ scale: pressed ? 0.99 : 1 }],
            })}
            className="h-13 rounded-xl items-center justify-center py-3.5"
          >
            <Text style={{ color: "#FFFFFF" }} className="text-base font-semibold">
              {currentSlide === slides.length - 1 ? "Get started" : "Next"}
            </Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}
