import React, { useState, useRef } from "react";
import { View, Text, Pressable, TextInput } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, Redirect } from "expo-router";
import { AuthShell, AuthInput, Button } from "@/components";
import { useWatermelonTheme } from "@/theme";
import { apiClient, API_BASE_URL } from "../../src/services/api";
import { useAuthStore } from "../../src/stores/authStore";
import { cn } from "@/lib/utils";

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

  const isEmailValid = EMAIL_REGEX.test(email.trim());

  const handleLogin = async () => {
    setFormError("");
    const nextErrors: { email?: string; password?: string } = {};

    if (!email.trim()) {
      nextErrors.email = "Enter your email address";
    } else if (!isEmailValid) {
      nextErrors.email = "Enter a valid email address";
    }

    if (!password) {
      nextErrors.password = "Enter your password";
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
          ? `Cannot reach server at ${API_BASE_URL}. Check your internet connection or try again in a moment.`
          : err.message;
      setFormError(
        Array.isArray(serverMsg)
          ? serverMsg[0]
          : serverMsg || netMsg || "Sign in failed. Verify your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to view your group balances, recent splits, and settlements."
      activeTab="login"
    >
      <View
        className={cn(
          "rounded-3xl p-5 border mb-5",
          isDark
            ? "bg-[#141D2E] border-[#23324D]"
            : "bg-white border-slate-200 shadow-sm"
        )}
      >
        {formError ? (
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
              {formError}
            </Text>
          </View>
        ) : null}

        <AuthInput
          label="Email address"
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
          isValid={isEmailValid}
          error={errors.email}
        />

        <AuthInput
          label="Password"
          placeholder="Enter your password"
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

        <View className="flex-row justify-end mb-5 -mt-1">
          <Pressable
            onPress={() => router.push("/(auth)/forgot-password")}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            className="active:opacity-70"
          >
            <Text className="text-xs font-bold text-emerald-500">
              Forgot password?
            </Text>
          </Pressable>
        </View>

        <Button
          label={loading ? "Signing in..." : "Sign in"}
          size="lg"
          variant="primary"
          fullWidth
          loading={loading}
          onPress={handleLogin}
        />
      </View>

      {/* Bottom Helper */}
      <View className="flex-row items-center justify-center py-2">
        <Text
          className={cn(
            "text-sm",
            isDark ? "text-slate-400" : "text-slate-600"
          )}
        >
          New to MatrixSplit?{" "}
        </Text>
        <Pressable
          onPress={() => router.replace("/(auth)/signup")}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          className="active:opacity-70"
        >
          <Text className="text-sm font-bold text-emerald-500">
            Create an account
          </Text>
        </Pressable>
      </View>
    </AuthShell>
  );
}
