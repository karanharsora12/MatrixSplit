import React, { useState } from "react";
import { View, Text, Pressable, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Button } from "@/components";
import { useWatermelonTheme } from "@/theme";
import { cn } from "@/lib/utils";

const slides: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle: string;
  label: string;
}[] = [
  {
    icon: "receipt-outline",
    title: "Track every shared expense",
    subtitle:
      "Keep group trips, flatmates, dinners, and couples aligned with real-time shared expense ledgers.",
    label: "Shared ledgers",
  },
  {
    icon: "git-network-outline",
    title: "Smart debt simplification",
    subtitle:
      "MatrixSplit runs min-cash-flow graph optimization to cut complex group debts down to the fewest transfers.",
    label: "Debt optimization",
  },
  {
    icon: "flash-outline",
    title: "Instant settlements",
    subtitle:
      "Record repayments via UPI, bank transfer, or cash with instant balance updates for every member.",
    label: "Multi-rail payouts",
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
      className={cn(
        "flex-1 justify-between px-6 py-4",
        isDark ? "bg-[#090D16]" : "bg-[#F8FAFC]"
      )}
    >
      {/* Top Bar */}
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center">
          <Image
            source={require("../../assets/images/icon.png")}
            className="w-8 h-8 rounded-lg mr-2.5"
            resizeMode="cover"
          />
          <Text
            className={cn(
              "text-base font-extrabold tracking-tight",
              isDark ? "text-white" : "text-slate-900"
            )}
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
            className={cn(
              "text-sm font-semibold",
              isDark ? "text-slate-400" : "text-slate-500"
            )}
          >
            Skip
          </Text>
        </Pressable>
      </View>

      {/* Center Feature Card */}
      <View className="items-center px-2">
        <View
          className={cn(
            "w-28 h-28 rounded-full items-center justify-center mb-6 border",
            isDark
              ? "bg-emerald-500/15 border-emerald-500/30"
              : "bg-emerald-50 border-emerald-200"
          )}
        >
          <Ionicons name={slide.icon} size={48} color="#10B981" />
        </View>

        <View
          className={cn(
            "px-3.5 py-1.5 rounded-full border mb-4",
            isDark
              ? "bg-[#141D2E] border-[#23324D]"
              : "bg-white border-slate-200 shadow-sm"
          )}
        >
          <Text className="text-xs font-bold text-emerald-500">
            {slide.label}
          </Text>
        </View>

        <Text
          className={cn(
            "text-3xl font-extrabold text-center tracking-tight leading-9 mb-3",
            isDark ? "text-white" : "text-slate-900"
          )}
        >
          {slide.title}
        </Text>

        <Text
          className={cn(
            "text-sm text-center leading-6 max-w-[320px]",
            isDark ? "text-slate-400" : "text-slate-600"
          )}
        >
          {slide.subtitle}
        </Text>
      </View>

      {/* Bottom Controls */}
      <View className="pb-2">
        {/* Interactive Pagination Dots */}
        <View className="flex-row items-center justify-center mb-6">
          {slides.map((_, idx) => (
            <Pressable
              key={idx}
              onPress={() => setCurrentSlide(idx)}
              hitSlop={{ top: 10, bottom: 10, left: 6, right: 6 }}
              className="mx-1"
            >
              <View
                className={cn(
                  "h-2 rounded-full",
                  idx === currentSlide
                    ? "w-7 bg-emerald-500"
                    : isDark
                    ? "w-2 bg-[#23324D]"
                    : "w-2 bg-slate-300"
                )}
              />
            </Pressable>
          ))}
        </View>

        <Button
          label={currentSlide === slides.length - 1 ? "Get started" : "Next"}
          size="lg"
          variant="primary"
          fullWidth
          onPress={handleNext}
        />
      </View>
    </SafeAreaView>
  );
}
