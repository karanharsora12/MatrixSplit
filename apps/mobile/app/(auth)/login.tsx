import React, { useState, useRef } from "react";
import {
  View,
  Text,
  Pressable,
  TextInput,
  ActivityIndicator,
} from "react-native";
import { useRouter, Redirect } from "expo-router";
import { AuthShell, AuthInput } from "@/components";
import { useWatermelonTheme } from "@/theme";
import { apiClient, API_BASE_URL } from "../../src/services/api";
import { useAuthStore } from "../../src/stores/authStore";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginScreen() {
  const router = useRouter();
  const { isDark } = useWatermelonTheme();
  const { isAuthenticated, isHydrated, setAuth } = useAuthStore();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );

  const passwordRef = useRef<TextInput>(null);

  if (isHydrated && isAuthenticated) {
    return <Redirect href="/(tabs)" />;
  }

  const handleLogin = async () => {
    setFormError("");
    const nextErrors: { email?: string; password?: string } = {};

    if (!email.trim()) {
      nextErrors.email = "Email is required";
    } else if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = "Enter a valid email address";
    }

    if (!password) {
      nextErrors.password = "Password is required";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setLoading(true);
    try {
      const res = await apiClient.post("/auth/login", {
        email: email.trim(),
        password,
      });

      const { user, accessToken, refreshToken } = res.data;
      setAuth(user, accessToken, refreshToken);
      router.replace("/(tabs)");
    } catch (err: any) {
      const serverMsg = err.response?.data?.message;
      const netMsg =
        err.message === "Network Error" || !err.response
          ? `Cannot reach server at ${API_BASE_URL}.`
          : err.message;
      setFormError(
        Array.isArray(serverMsg)
          ? serverMsg[0]
          : serverMsg || netMsg || "Invalid email or password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Sign in"
      subtitle="Enter your email and password to continue."
    >
      {formError ? (
        <View
          style={{
            backgroundColor: isDark ? "rgba(244,63,94,0.12)" : "#FFF1F2",
            borderColor: isDark ? "rgba(244,63,94,0.3)" : "#FECDD3",
            borderWidth: 1,
          }}
          className="rounded-xl p-3 mb-4"
        >
          <Text className="text-xs font-medium text-rose-500 leading-4">
            {formError}
          </Text>
        </View>
      ) : null}

      <AuthInput
        label="Email"
        placeholder="you@example.com"
        value={email}
        onChangeText={(val) => {
          setEmail(val);
          if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
        }}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="next"
        onSubmitEditing={() => passwordRef.current?.focus()}
        leftIconName="mail-outline"
        error={errors.email}
      />

      <AuthInput
        label="Password"
        placeholder="••••••••"
        value={password}
        onChangeText={(val) => {
          setPassword(val);
          if (errors.password) setErrors((p) => ({ ...p, password: undefined }));
        }}
        isPassword
        returnKeyType="done"
        onSubmitEditing={handleLogin}
        leftIconName="lock-closed-outline"
        error={errors.password}
      />

      <View className="flex-row justify-end mb-6 -mt-1">
        <Pressable
          onPress={() => router.push("/(auth)/forgot-password")}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          className="active:opacity-70"
        >
          <Text className="text-xs font-semibold text-emerald-500">
            Forgot password?
          </Text>
        </Pressable>
      </View>

      <Pressable
        onPress={handleLogin}
        disabled={loading}
        style={({ pressed }) => ({
          backgroundColor: pressed ? "#059669" : "#10B981",
          opacity: loading ? 0.7 : 1,
          transform: [{ scale: pressed && !loading ? 0.99 : 1 }],
        })}
        className="h-13 rounded-xl items-center justify-center py-3.5"
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" size="small" />
        ) : (
          <Text style={{ color: "#FFFFFF" }} className="text-base font-semibold">
            Sign in
          </Text>
        )}
      </Pressable>

      <View className="flex-row items-center justify-center mt-6">
        <Text
          style={{ color: isDark ? "#94A3B8" : "#64748B" }}
          className="text-sm"
        >
          Don't have an account?{" "}
        </Text>
        <Pressable
          onPress={() => router.replace("/(auth)/signup")}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          className="active:opacity-70"
        >
          <Text className="text-sm font-semibold text-emerald-500">
            Sign up
          </Text>
        </Pressable>
      </View>
    </AuthShell>
  );
}
