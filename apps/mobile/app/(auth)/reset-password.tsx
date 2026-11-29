import React, { useState } from "react";
import { View, Text, Pressable, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { AuthShell, AuthInput, dialog } from "@/components";
import { useWatermelonTheme } from "@/theme";

export default function ResetPasswordScreen() {
  const router = useRouter();
  const { isDark } = useWatermelonTheme();

  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleReset = async () => {
    setError("");
    if (!code.trim()) {
      setError("Enter the reset code sent to your email.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      dialog.success(
        "Password updated",
        "Your password has been updated. Sign in with your new credentials.",
        () => router.replace("/(auth)/login")
      );
    }, 1000);
  };

  return (
    <AuthShell
      title="New password"
      subtitle="Enter the code from your email and choose a new password."
    >
      {error ? (
        <View
          style={{
            backgroundColor: isDark ? "rgba(244,63,94,0.12)" : "#FFF1F2",
            borderColor: isDark ? "rgba(244,63,94,0.3)" : "#FECDD3",
            borderWidth: 1,
          }}
          className="rounded-xl p-3 mb-4"
        >
          <Text className="text-xs font-medium text-rose-500 leading-4">
            {error}
          </Text>
        </View>
      ) : null}

      <AuthInput
        label="Reset code"
        placeholder="123456"
        value={code}
        onChangeText={(val) => {
          setCode(val);
          if (error) setError("");
        }}
        autoCapitalize="characters"
        leftIconName="key-outline"
      />

      <AuthInput
        label="New password"
        placeholder="Min 8 characters"
        value={password}
        onChangeText={(val) => {
          setPassword(val);
          if (error) setError("");
        }}
        isPassword
        leftIconName="lock-closed-outline"
      />

      <AuthInput
        label="Confirm password"
        placeholder="Re-enter password"
        value={confirmPassword}
        onChangeText={(val) => {
          setConfirmPassword(val);
          if (error) setError("");
        }}
        isPassword
        leftIconName="shield-checkmark-outline"
      />

      <Pressable
        onPress={handleReset}
        disabled={loading}
        style={({ pressed }) => ({
          backgroundColor: pressed ? "#059669" : "#10B981",
          opacity: loading ? 0.7 : 1,
        })}
        className="h-13 rounded-xl items-center justify-center py-3.5 mt-2"
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" size="small" />
        ) : (
          <Text style={{ color: "#FFFFFF" }} className="text-base font-semibold">
            Save password
          </Text>
        )}
      </Pressable>
    </AuthShell>
  );
}
