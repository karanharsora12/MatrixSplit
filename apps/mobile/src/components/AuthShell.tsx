import React from "react";
import {
  View,
  Text,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useWatermelonTheme } from "@/theme";

interface AuthShellProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  onBack?: () => void;
  showBack?: boolean;
}

export const AuthShell: React.FC<AuthShellProps> = ({
  children,
  title,
  subtitle,
  onBack,
  showBack = true,
}) => {
  const router = useRouter();
  const { isDark } = useWatermelonTheme();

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
      style={{ flex: 1, backgroundColor: isDark ? "#090D16" : "#FFFFFF" }}
    >
      {showBack ? (
        <View className="px-6 pt-3 pb-1">
          <Pressable
            onPress={handleBack}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            className="w-9 h-9 rounded-full items-center justify-center -ml-2 active:opacity-60"
            accessibilityLabel="Go back"
          >
            <Ionicons
              name="arrow-back"
              size={22}
              color={isDark ? "#F8FAFC" : "#0F172A"}
            />
          </Pressable>
        </View>
      ) : null}

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={{
            paddingHorizontal: 24,
            paddingTop: 16,
            paddingBottom: 32,
            flexGrow: 1,
          }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View className="mb-7">
            <Text
              style={{ color: isDark ? "#F8FAFC" : "#0F172A" }}
              className="text-2xl font-bold tracking-tight"
            >
              {title}
            </Text>
            {subtitle ? (
              <Text
                style={{ color: isDark ? "#94A3B8" : "#64748B" }}
                className="text-sm mt-1.5 leading-5"
              >
                {subtitle}
              </Text>
            ) : null}
          </View>

          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
