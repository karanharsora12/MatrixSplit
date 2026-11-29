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
  hint?: string;
  leftIconName: keyof typeof Ionicons.glyphMap;
  isPassword?: boolean;
  isValid?: boolean;
  rightAction?: React.ReactNode;
}

export const AuthInput: React.FC<AuthInputProps> = ({
  label,
  error,
  hint,
  leftIconName,
  isPassword = false,
  isValid = false,
  rightAction,
  value,
  onFocus,
  onBlur,
  ...rest
}) => {
  const { isDark } = useWatermelonTheme();
  const [focused, setFocused] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const hasValue = Boolean(value && value.length > 0);

  return (
    <View className="mb-4 w-full">
      <View className="flex-row items-center justify-between mb-1.5">
        <Text
          className={cn(
            "text-xs font-semibold",
            error
              ? "text-rose-500"
              : focused
              ? "text-emerald-500"
              : isDark
              ? "text-slate-300"
              : "text-slate-700"
          )}
        >
          {label}
        </Text>
        {hint && !error ? (
          <Text
            className={cn(
              "text-[11px]",
              isDark ? "text-slate-400" : "text-slate-500"
            )}
          >
            {hint}
          </Text>
        ) : null}
      </View>

      <View
        className={cn(
          "min-h-[52px] rounded-2xl flex-row items-center px-3.5 border-[1.5px]",
          isDark ? "bg-[#0B111E]" : "bg-slate-50",
          error
            ? "border-rose-500"
            : focused
            ? isDark
              ? "border-emerald-500 bg-[#0F172A]"
              : "border-emerald-500 bg-white"
            : isDark
            ? "border-[#23324D]"
            : "border-slate-200"
        )}
      >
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

        <TextInput
          value={value}
          placeholderTextColor={isDark ? "#475569" : "#94A3B8"}
          secureTextEntry={isPassword && !revealed}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          className={cn(
            "flex-1 text-[15px] font-medium py-3",
            isDark ? "text-slate-50" : "text-slate-900"
          )}
          {...rest}
        />

        {isValid && !error && hasValue && !isPassword ? (
          <Ionicons
            name="checkmark-circle"
            size={18}
            color="#10B981"
            style={{ marginLeft: 6 }}
          />
        ) : null}

        {isPassword ? (
          <Pressable
            onPress={() => setRevealed((prev) => !prev)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            className="ml-2 p-1 active:opacity-60"
            accessibilityLabel={revealed ? "Hide password" : "Show password"}
          >
            <Ionicons
              name={revealed ? "eye-off-outline" : "eye-outline"}
              size={19}
              color={isDark ? "#94A3B8" : "#64748B"}
            />
          </Pressable>
        ) : null}

        {rightAction ? <View className="ml-2">{rightAction}</View> : null}
      </View>

      {error ? (
        <View className="flex-row items-center mt-1.5 px-1">
          <Ionicons
            name="alert-circle"
            size={13}
            color="#F43F5E"
            style={{ marginRight: 5 }}
          />
          <Text className="text-xs font-medium text-rose-500 flex-1">
            {error}
          </Text>
        </View>
      ) : null}
    </View>
  );
};
