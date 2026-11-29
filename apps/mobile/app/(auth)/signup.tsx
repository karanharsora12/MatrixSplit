import React, { useState } from "react";
import { View, Text, Pressable, ActivityIndicator } from "react-native";
import { useRouter, Redirect } from "expo-router";
import { AuthShell, AuthInput } from "@/components";
import { useWatermelonTheme } from "@/theme";
import { apiClient, API_BASE_URL } from "../../src/services/api";
import { useAuthStore } from "../../src/stores/authStore";
import { CurrencyCode } from "@matrixsplit/shared";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const currencyData: { code: CurrencyCode; symbol: string }[] = [
  { code: "INR", symbol: "₹" },
  { code: "USD", symbol: "$" },
  { code: "EUR", symbol: "€" },
  { code: "GBP", symbol: "£" },
];

export default function SignupScreen() {
  const router = useRouter();
  const { isDark } = useWatermelonTheme();
  const { isAuthenticated, isHydrated, setAuth } = useAuthStore();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [defaultCurrency, setDefaultCurrency] = useState<CurrencyCode>("INR");
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (isHydrated && isAuthenticated) {
    return <Redirect href="/(tabs)" />;
  }

  const handleSignup = async () => {
    setFormError("");
    const newErrors: Record<string, string> = {};

    if (!fullName.trim()) newErrors.fullName = "Full name is required";
    if (!email.trim() || !EMAIL_REGEX.test(email.trim())) {
      newErrors.email = "Enter a valid email address";
    }
    if (!password || password.length < 8) {
      newErrors.password = "Must be at least 8 characters";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setLoading(true);
    try {
      const res = await apiClient.post("/auth/signup", {
        fullName: fullName.trim(),
        email: email.trim(),
        password,
        defaultCurrency,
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
          : serverMsg || netMsg || "Could not create account."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Create account"
      subtitle="Set up your account to start splitting bills."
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
        label="Full name"
        placeholder="Alice Johnson"
        value={fullName}
        onChangeText={(val) => {
          setFullName(val);
          if (errors.fullName) setErrors((p) => ({ ...p, fullName: "" }));
        }}
        leftIconName="person-outline"
        error={errors.fullName}
      />

      <AuthInput
        label="Email"
        placeholder="alice@example.com"
        value={email}
        onChangeText={(val) => {
          setEmail(val);
          if (errors.email) setErrors((p) => ({ ...p, email: "" }));
        }}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        leftIconName="mail-outline"
        error={errors.email}
      />

      <AuthInput
        label="Password"
        placeholder="Min 8 characters"
        value={password}
        onChangeText={(val) => {
          setPassword(val);
          if (errors.password) setErrors((p) => ({ ...p, password: "" }));
        }}
        isPassword
        leftIconName="lock-closed-outline"
        error={errors.password}
      />

      <Text
        style={{ color: isDark ? "#CBD5E1" : "#334155" }}
        className="text-xs font-medium mb-2"
      >
        Currency
      </Text>
      <View className="flex-row mb-6">
        {currencyData.map((curr, idx) => {
          const selected = defaultCurrency === curr.code;
          return (
            <Pressable
              key={curr.code}
              onPress={() => setDefaultCurrency(curr.code)}
              style={{
                backgroundColor: selected
                  ? "#10B981"
                  : isDark
                  ? "#111827"
                  : "#F8FAFC",
                borderColor: selected
                  ? "#10B981"
                  : isDark
                  ? "#1F2937"
                  : "#E2E8F0",
                borderWidth: 1,
                marginRight: idx < currencyData.length - 1 ? 8 : 0,
              }}
              className="flex-1 h-10 rounded-xl flex-row items-center justify-center active:opacity-80"
            >
              <Text
                style={{
                  color: selected
                    ? "#FFFFFF"
                    : isDark
                    ? "#CBD5E1"
                    : "#334155",
                }}
                className="text-xs font-semibold"
              >
                {curr.symbol} {curr.code}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Pressable
        onPress={handleSignup}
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
            Create account
          </Text>
        )}
      </Pressable>

      <View className="flex-row items-center justify-center mt-6">
        <Text
          style={{ color: isDark ? "#94A3B8" : "#64748B" }}
          className="text-sm"
        >
          Already have an account?{" "}
        </Text>
        <Pressable
          onPress={() => router.replace("/(auth)/login")}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          className="active:opacity-70"
        >
          <Text className="text-sm font-semibold text-emerald-500">
            Sign in
          </Text>
        </Pressable>
      </View>
    </AuthShell>
  );
}
