import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  TextInputProps,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useWatermelonTheme } from "@/theme";
import { cn } from "@/lib/utils";

export interface AuthInputProps extends Omit<TextInputProps, "style"> {
  label: string;
  error?: string;
  leftIconName?: keyof typeof Ionicons.glyphMap;
  isPassword?: boolean;
}

export const AuthInput: React.FC<AuthInputProps> = ({
  label,
  error,
  leftIconName,
  isPassword = false,
  value,
  onFocus,
  onBlur,
  ...rest
}) => {
  const { isDark } = useWatermelonTheme();
  const [focused, setFocused] = useState(false);
  const [revealed, setRevealed] = useState(false);

  return (
    <View className="mb-4 w-full">
      <Text
        className={cn(
          "text-xs font-medium mb-1.5",
          error
            ? "text-rose-500"
            : focused
            ? "text-emerald-600"
            : isDark
            ? "text-slate-300"
            : "text-slate-700"
        )}
      >
        {label}
      </Text>

      <View
        style={{
          backgroundColor: isDark ? "#111827" : "#FFFFFF",
          borderColor: error
            ? "#F43F5E"
            : focused
            ? "#10B981"
            : isDark
            ? "#1F2937"
            : "#E2E8F0",
          borderWidth: focused || error ? 1.5 : 1,
        }}
        className="h-12 rounded-xl flex-row items-center px-3.5"
      >
        {leftIconName ? (
          <Ionicons
            name={leftIconName}
            size={18}
            color={
              error
                ? "#F43F5E"
                : focused
                ? "#10B981"
                : isDark
                ? "#64748B"
                : "#94A3B8"
            }
            style={{ marginRight: 10 }}
          />
        ) : null}

        <TextInput
          value={value}
          placeholderTextColor={isDark ? "#4B5563" : "#94A3B8"}
          secureTextEntry={isPassword && !revealed}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          style={{
            flex: 1,
            color: isDark ? "#F8FAFC" : "#0F172A",
            fontSize: 15,
          }}
          className="font-normal py-0"
          {...rest}
        />

        {isPassword ? (
          <Pressable
            onPress={() => setRevealed((prev) => !prev)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            className="ml-2 p-1 active:opacity-60"
            accessibilityLabel={revealed ? "Hide password" : "Show password"}
          >
            <Ionicons
              name={revealed ? "eye-off-outline" : "eye-outline"}
              size={18}
              color={isDark ? "#94A3B8" : "#64748B"}
            />
          </Pressable>
        ) : null}
      </View>

      {error ? (
        <Text className="text-xs text-rose-500 mt-1">{error}</Text>
      ) : null}
    </View>
  );
};
