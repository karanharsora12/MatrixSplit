import React, { useState } from "react";
import { View, Text, Pressable, ScrollView, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, Redirect } from "expo-router";
import { Button } from "@/components";
import { useWatermelonTheme } from "@/theme";
import { useThemeStore } from "../../src/stores/themeStore";
import { useAuthStore } from "../../src/stores/authStore";
import { cn } from "@/lib/utils";

const PRESET_SCENARIOS = [
  {
    id: "trip",
    title: "Goa Villa Stay",
    icon: "airplane-outline" as const,
    total: 18600,
    note: "4-night booking split equally",
  },
  {
    id: "dinner",
    title: "Friday Dinner",
    icon: "restaurant-outline" as const,
    total: 3600,
    note: "Mains & drinks shared",
  },
  {
    id: "fuel",
    title: "Roadtrip Fuel",
    icon: "car-outline" as const,
    total: 4800,
    note: "Highway tolls & petrol",
  },
];

const AVATAR_COLORS = [
  { letter: "A", bg: "bg-blue-500" },
  { letter: "R", bg: "bg-amber-500" },
  { letter: "K", bg: "bg-violet-500" },
  { letter: "S", bg: "bg-emerald-500" },
  { letter: "M", bg: "bg-rose-500" },
  { letter: "P", bg: "bg-cyan-500" },
];

export default function WelcomeScreen() {
  const router = useRouter();
  const { isDark } = useWatermelonTheme();
  const { setMode } = useThemeStore();
  const { isAuthenticated, isHydrated } = useAuthStore();

  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [splitCount, setSplitCount] = useState(4);

  if (isHydrated && isAuthenticated) {
    return <Redirect href="/(tabs)" />;
  }

  const activeScenario = PRESET_SCENARIOS[scenarioIdx];
  const perPerson = Math.round(activeScenario.total / splitCount);

  return (
    <SafeAreaView
      edges={["top", "bottom", "left", "right"]}
      className={cn("flex-1", isDark ? "bg-[#090D16]" : "bg-[#F8FAFC]")}
    >
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 24,
          paddingTop: 12,
          paddingBottom: 28,
          flexGrow: 1,
          justifyContent: "space-between",
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Brand Row + Theme Toggle */}
        <View>
          <View className="flex-row items-center justify-between mb-6">
            <View className="flex-row items-center">
              <Image
                source={require("../../assets/images/icon.png")}
                className="w-10 h-10 rounded-xl mr-3"
                resizeMode="cover"
              />
              <Text
                className={cn(
                  "text-xl font-extrabold tracking-tight",
                  isDark ? "text-white" : "text-slate-900"
                )}
              >
                MatrixSplit
              </Text>
            </View>

            <Pressable
              onPress={() => setMode(isDark ? "light" : "dark")}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              className={cn(
                "flex-row items-center h-9 px-3 rounded-full border active:scale-95",
                isDark
                  ? "bg-[#141D2E] border-[#23324D]"
                  : "bg-white border-slate-200 shadow-sm"
              )}
              accessibilityLabel="Toggle color theme"
            >
              <Ionicons
                name={isDark ? "sunny-outline" : "moon-outline"}
                size={15}
                color={isDark ? "#FBBF24" : "#475569"}
                style={{ marginRight: 5 }}
              />
              <Text
                className={cn(
                  "text-xs font-semibold",
                  isDark ? "text-slate-300" : "text-slate-600"
                )}
              >
                {isDark ? "Light" : "Dark"}
              </Text>
            </Pressable>
          </View>

          {/* Editorial Hero Title */}
          <Text
            className={cn(
              "text-3xl font-extrabold tracking-tight leading-9 mb-2",
              isDark ? "text-white" : "text-slate-900"
            )}
          >
            Split every bill cleanly, settle in one tap.
          </Text>
          <Text
            className={cn(
              "text-sm leading-5 mb-6",
              isDark ? "text-slate-400" : "text-slate-600"
            )}
          >
            Track shared trips, flat expenses, and group balances without spreadsheet headaches.
          </Text>

          {/* Interactive Live Split Simulator */}
          <View
            className={cn(
              "rounded-3xl p-5 border mb-6",
              isDark
                ? "bg-[#141D2E] border-[#23324D]"
                : "bg-white border-slate-200 shadow-sm"
            )}
          >
            {/* Scenario Switcher Pills */}
            <View className="flex-row items-center mb-4">
              {PRESET_SCENARIOS.map((item, idx) => {
                const selected = idx === scenarioIdx;
                return (
                  <Pressable
                    key={item.id}
                    onPress={() => setScenarioIdx(idx)}
                    className={cn(
                      "px-3 py-1.5 rounded-full mr-2 border active:scale-95",
                      selected
                        ? "bg-emerald-500 border-emerald-500"
                        : isDark
                        ? "bg-[#0B111E] border-[#23324D]"
                        : "bg-slate-50 border-slate-200"
                    )}
                  >
                    <Text
                      className={cn(
                        "text-xs font-semibold",
                        selected
                          ? "text-white"
                          : isDark
                          ? "text-slate-300"
                          : "text-slate-600"
                      )}
                    >
                      {item.title}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {/* Scenario Header & Total */}
            <View className="flex-row items-center justify-between mb-4">
              <View className="flex-row items-center flex-1 mr-3">
                <View
                  className={cn(
                    "w-11 h-11 rounded-2xl items-center justify-center mr-3",
                    isDark ? "bg-emerald-500/15" : "bg-emerald-50"
                  )}
                >
                  <Ionicons
                    name={activeScenario.icon}
                    size={20}
                    color="#10B981"
                  />
                </View>
                <View className="flex-1">
                  <Text
                    className={cn(
                      "text-base font-bold tracking-tight",
                      isDark ? "text-white" : "text-slate-900"
                    )}
                  >
                    {activeScenario.title}
                  </Text>
                  <Text
                    className={cn(
                      "text-xs mt-0.5",
                      isDark ? "text-slate-400" : "text-slate-500"
                    )}
                  >
                    {activeScenario.note}
                  </Text>
                </View>
              </View>

              <View className="items-end">
                <Text
                  className={cn(
                    "text-lg font-extrabold font-mono",
                    isDark ? "text-white" : "text-slate-900"
                  )}
                >
                  ₹{activeScenario.total.toLocaleString("en-IN")}
                </Text>
                <Text className="text-[11px] font-semibold text-emerald-500">
                  +₹{perPerson.toLocaleString("en-IN")} each
                </Text>
              </View>
            </View>

            {/* Divider */}
            <View
              className={cn(
                "h-[1px] mb-4",
                isDark ? "bg-[#23324D]" : "bg-slate-100"
              )}
            />

            {/* Interactive People Count Adjuster */}
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center">
                <View className="flex-row items-center mr-2.5">
                  {AVATAR_COLORS.slice(0, splitCount).map((av, i) => (
                    <View
                      key={av.letter}
                      style={{ marginLeft: i === 0 ? 0 : -8, zIndex: 10 - i }}
                      className={cn(
                        "w-7 h-7 rounded-full items-center justify-center border-2",
                        av.bg,
                        isDark ? "border-[#141D2E]" : "border-white"
                      )}
                    >
                      <Text className="text-[10px] font-bold text-white">
                        {av.letter}
                      </Text>
                    </View>
                  ))}
                </View>
                <Text
                  className={cn(
                    "text-xs font-semibold",
                    isDark ? "text-slate-300" : "text-slate-600"
                  )}
                >
                  {splitCount} people
                </Text>
              </View>

              <View className="flex-row items-center">
                <Pressable
                  onPress={() => setSplitCount((c) => Math.max(2, c - 1))}
                  disabled={splitCount <= 2}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  className={cn(
                    "w-8 h-8 rounded-xl border items-center justify-center active:scale-90",
                    splitCount <= 2 ? "opacity-40" : "",
                    isDark
                      ? "bg-[#0B111E] border-[#23324D]"
                      : "bg-slate-50 border-slate-200"
                  )}
                  accessibilityLabel="Decrease people count"
                >
                  <Ionicons
                    name="remove"
                    size={16}
                    color={isDark ? "#E2E8F0" : "#334155"}
                  />
                </Pressable>

                <Text
                  className={cn(
                    "mx-2.5 text-sm font-bold font-mono",
                    isDark ? "text-white" : "text-slate-900"
                  )}
                >
                  {splitCount}
                </Text>

                <Pressable
                  onPress={() => setSplitCount((c) => Math.min(6, c + 1))}
                  disabled={splitCount >= 6}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  className={cn(
                    "w-8 h-8 rounded-xl border items-center justify-center active:scale-90",
                    splitCount >= 6 ? "opacity-40" : "",
                    isDark
                      ? "bg-[#0B111E] border-[#23324D]"
                      : "bg-slate-50 border-slate-200"
                  )}
                  accessibilityLabel="Increase people count"
                >
                  <Ionicons
                    name="add"
                    size={16}
                    color={isDark ? "#E2E8F0" : "#334155"}
                  />
                </Pressable>
              </View>
            </View>
          </View>

          {/* Concise Value Highlights */}
          <View className="mb-6 gap-3.5">
            <View className="flex-row items-center">
              <View
                className={cn(
                  "w-10 h-10 rounded-xl items-center justify-center mr-3.5",
                  isDark ? "bg-emerald-500/15" : "bg-emerald-50"
                )}
              >
                <Ionicons name="git-network-outline" size={19} color="#10B981" />
              </View>
              <View className="flex-1">
                <Text
                  className={cn(
                    "text-sm font-bold",
                    isDark ? "text-white" : "text-slate-900"
                  )}
                >
                  Minimal group transfers
                </Text>
                <Text
                  className={cn(
                    "text-xs mt-0.5",
                    isDark ? "text-slate-400" : "text-slate-500"
                  )}
                >
                  Smart debt simplification cuts multi-way payouts down to the fewest transfers.
                </Text>
              </View>
            </View>

            <View className="flex-row items-center">
              <View
                className={cn(
                  "w-10 h-10 rounded-xl items-center justify-center mr-3.5",
                  isDark ? "bg-blue-500/15" : "bg-blue-50"
                )}
              >
                <Ionicons name="flash-outline" size={19} color="#3B82F6" />
              </View>
              <View className="flex-1">
                <Text
                  className={cn(
                    "text-sm font-bold",
                    isDark ? "text-white" : "text-slate-900"
                  )}
                >
                  Live balances across devices
                </Text>
                <Text
                  className={cn(
                    "text-xs mt-0.5",
                    isDark ? "text-slate-400" : "text-slate-500"
                  )}
                >
                  Record UPI, bank, or cash settlements with instant sync for everyone.
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Bottom CTAs */}
        <View className="w-full pt-2">
          <Button
            label="Create free account"
            size="lg"
            variant="primary"
            fullWidth
            onPress={() => router.push("/(auth)/signup")}
          />

          <View className="flex-row items-center justify-between mt-4 px-1">
            <View className="flex-row items-center">
              <Text
                className={cn(
                  "text-sm",
                  isDark ? "text-slate-400" : "text-slate-600"
                )}
              >
                Have an account?{" "}
              </Text>
              <Pressable
                onPress={() => router.push("/(auth)/login")}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                className="active:opacity-70"
              >
                <Text className="text-sm font-bold text-emerald-500">
                  Sign in
                </Text>
              </Pressable>
            </View>

            <Pressable
              onPress={() => router.push("/(auth)/onboarding")}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              className="active:opacity-70"
            >
              <Text
                className={cn(
                  "text-xs font-semibold",
                  isDark ? "text-slate-400" : "text-slate-500"
                )}
              >
                How it works
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
