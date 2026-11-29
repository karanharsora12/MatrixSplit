import React, { useState } from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { AuthShell, AuthInput, Button, dialog } from "@/components";
import { useWatermelonTheme } from "@/theme";
import { cn } from "@/lib/utils";

export default function ResetPasswordScreen() {
  const router = useRouter();
  const { isDark } = useWatermelonTheme();

  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const passwordsMatch =
    password.length >= 8 && confirmPassword.length > 0 && password === confirmPassword;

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
      title="Set new password"
      subtitle="Enter the reset token from your email along with a new password."
    >
      <View
        className={cn(
          "rounded-3xl p-5 border mb-5",
          isDark
            ? "bg-[#141D2E] border-[#23324D]"
            : "bg-white border-slate-200 shadow-sm"
        )}
      >
        {error ? (
          <View
            className={cn(
              "flex-row items-start p-3.5 rounded-2xl border mb-4",
              isDark
                ? "bg-rose-500/10 border-rose-500/30"
                : "bg-rose-50 border-rose-200"
            )}
          >
            <Ionicons
              name="alert-circle"
              size={18}
              color="#F43F5E"
              style={{ marginRight: 8, marginTop: 1 }}
            />
            <Text className="text-xs font-medium text-rose-500 flex-1 leading-4">
              {error}
            </Text>
          </View>
        ) : null}

        <AuthInput
          label="Reset code"
          placeholder="e.g. 123456"
          value={code}
          onChangeText={(val) => {
            setCode(val);
            if (error) setError("");
          }}
          autoCapitalize="characters"
          leftIconName="key-outline"
          isValid={code.trim().length >= 6}
        />

        <AuthInput
          label="New password"
          hint="Min 8 characters"
          placeholder="Enter new password"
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

        {confirmPassword.length > 0 ? (
          <View className="flex-row items-center -mt-2 mb-4 px-1">
            <Ionicons
              name={passwordsMatch ? "checkmark-circle" : "close-circle"}
              size={14}
              color={passwordsMatch ? "#10B981" : "#F43F5E"}
              style={{ marginRight: 5 }}
            />
            <Text
              className={cn(
                "text-xs font-semibold",
                passwordsMatch ? "text-emerald-500" : "text-rose-500"
              )}
            >
              {passwordsMatch ? "Passwords match" : "Passwords do not match"}
            </Text>
          </View>
        ) : null}

        <Button
          label={loading ? "Updating password..." : "Save new password"}
          size="lg"
          variant="primary"
          fullWidth
          onPress={handleReset}
          loading={loading}
        />
      </View>
    </AuthShell>
  );
}
