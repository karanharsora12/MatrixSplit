import React from "react";
import {
  View,
  Text,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useWatermelonTheme } from "@/theme";
import { useThemeStore } from "../stores/themeStore";
import { cn } from "@/lib/utils";

interface AuthShellProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
  onBack?: () => void;
  showBack?: boolean;
  activeTab?: "login" | "signup";
  headerAccessory?: React.ReactNode;
}

export const AuthShell: React.FC<AuthShellProps> = ({
  children,
  title,
  subtitle,
  onBack,
  showBack = true,
  activeTab,
  headerAccessory,
}) => {
  const router = useRouter();
  const { isDark } = useWatermelonTheme();
  const { setMode } = useThemeStore();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/(auth)/welcome");
    }
  };

  return (
    <SafeAreaView
      edges={["top", "bottom", "left", "right"]}
      className={cn("flex-1", isDark ? "bg-[#090D16]" : "bg-[#F8FAFC]")}
    >
      {/* Top Navigation Row */}
      <View className="flex-row items-center justify-between px-6 pt-2 pb-2">
        {showBack ? (
          <Pressable
            onPress={handleBack}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            className={cn(
              "w-10 h-10 rounded-xl border items-center justify-center active:scale-95",
              isDark
                ? "bg-[#141D2E] border-[#23324D] active:bg-[#1E2A42]"
                : "bg-white border-slate-200 active:bg-slate-100 shadow-sm"
            )}
            accessibilityLabel="Go back"
          >
            <Ionicons
              name="chevron-back"
              size={20}
              color={isDark ? "#F8FAFC" : "#0F172A"}
            />
          </Pressable>
        ) : (
          <View className="flex-row items-center">
            <Image
              source={require("../../assets/images/icon.png")}
              className="w-8 h-8 rounded-lg mr-2.5"
              resizeMode="cover"
            />
            <Text
              className={cn(
                "text-lg font-extrabold tracking-tight",
                isDark ? "text-white" : "text-slate-900"
              )}
            >
              MatrixSplit
            </Text>
          </View>
        )}

        {/* Quick Light/Dark Toggle */}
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

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1"
      >
        <ScrollView
          contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 32, flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Header Block */}
          <View className="mt-4 mb-6">
            {showBack ? (
              <View className="flex-row items-center mb-4">
                <Image
                  source={require("../../assets/images/icon.png")}
                  className="w-11 h-11 rounded-2xl mr-3"
                  resizeMode="cover"
                />
                <View>
                  <Text
                    className={cn(
                      "text-xs font-bold",
                      isDark ? "text-emerald-400" : "text-emerald-600"
                    )}
                  >
                    MatrixSplit
                  </Text>
                  <Text
                    className={cn(
                      "text-2xl font-extrabold tracking-tight",
                      isDark ? "text-white" : "text-slate-900"
                    )}
                  >
                    {title}
                  </Text>
                </View>
              </View>
            ) : (
              <Text
                className={cn(
                  "text-3xl font-extrabold tracking-tight mb-1",
                  isDark ? "text-white" : "text-slate-900"
                )}
              >
                {title}
              </Text>
            )}

            <Text
              className={cn(
                "text-sm leading-5",
                isDark ? "text-slate-400" : "text-slate-600"
              )}
            >
              {subtitle}
            </Text>

            {headerAccessory ? (
              <View className="mt-4">{headerAccessory}</View>
            ) : null}
          </View>

          {/* Segmented Auth Mode Switcher (Login <-> Signup) */}
          {activeTab ? (
            <View
              className={cn(
                "flex-row p-1 rounded-2xl border mb-5",
                isDark
                  ? "bg-[#141D2E] border-[#23324D]"
                  : "bg-slate-100 border-slate-200"
              )}
            >
              <Pressable
                onPress={() => {
                  if (activeTab !== "login") router.replace("/(auth)/login");
                }}
                className={cn(
                  "flex-1 py-2.5 rounded-xl items-center justify-center active:opacity-80",
                  activeTab === "login"
                    ? isDark
                      ? "bg-[#090D16] border border-[#23324D]"
                      : "bg-white shadow-sm"
                    : ""
                )}
              >
                <Text
                  className={cn(
                    "text-xs font-bold",
                    activeTab === "login"
                      ? isDark
                        ? "text-white"
                        : "text-slate-900"
                      : isDark
                      ? "text-slate-400"
                      : "text-slate-500"
                  )}
                >
                  Sign In
                </Text>
              </Pressable>

              <Pressable
                onPress={() => {
                  if (activeTab !== "signup") router.replace("/(auth)/signup");
                }}
                className={cn(
                  "flex-1 py-2.5 rounded-xl items-center justify-center active:opacity-80",
                  activeTab === "signup"
                    ? isDark
                      ? "bg-[#090D16] border border-[#23324D]"
                      : "bg-white shadow-sm"
                    : ""
                )}
              >
                <Text
                  className={cn(
                    "text-xs font-bold",
                    activeTab === "signup"
                      ? isDark
                        ? "text-white"
                        : "text-slate-900"
                      : isDark
                      ? "text-slate-400"
                      : "text-slate-500"
                  )}
                >
                  Create Account
                </Text>
              </Pressable>
            </View>
          ) : null}

          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
