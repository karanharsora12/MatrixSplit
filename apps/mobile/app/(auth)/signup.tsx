import React, { useState, useMemo } from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, Redirect } from "expo-router";
import { AuthShell, AuthInput, Button } from "@/components";
import { useWatermelonTheme } from "@/theme";
import { apiClient, API_BASE_URL } from "../../src/services/api";
import { useAuthStore } from "../../src/stores/authStore";
import { CurrencyCode } from "@matrixsplit/shared";
import { cn } from "@/lib/utils";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const currencyData: { code: CurrencyCode; symbol: string; name: string }[] = [
  { code: "INR", symbol: "₹", name: "Rupee" },
  { code: "USD", symbol: "$", name: "Dollar" },
  { code: "EUR", symbol: "€", name: "Euro" },
  { code: "GBP", symbol: "£", name: "Pound" },
];

function getPasswordStrength(pw: string): {
  score: number;
  label: string;
  barClass: string;
  textClass: string;
} {
  if (!pw) {
    return {
      score: 0,
      label: "8+ characters",
      barClass: "bg-slate-400",
      textClass: "text-slate-400",
    };
  }
  let score = 0;
  if (pw.length >= 8) score += 1;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score += 1;
  if (/[0-9]/.test(pw) || /[^A-Za-z0-9]/.test(pw)) score += 1;

  if (score <= 1) {
    return {
      score: 1,
      label: pw.length < 8 ? "Too short" : "Weak",
      barClass: "bg-rose-500",
      textClass: "text-rose-500",
    };
  }
  if (score === 2) {
    return {
      score: 2,
      label: "Fair",
      barClass: "bg-amber-500",
      textClass: "text-amber-500",
    };
  }
  return {
    score: 3,
    label: "Strong",
    barClass: "bg-emerald-500",
    textClass: "text-emerald-500",
  };
}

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

  const strength = useMemo(() => getPasswordStrength(password), [password]);
  const isEmailValid = EMAIL_REGEX.test(email.trim());
  const isNameValid = fullName.trim().length >= 2;

  if (isHydrated && isAuthenticated) {
    return <Redirect href="/(tabs)" />;
  }

  const handleSignup = async () => {
    setFormError("");
    const newErrors: Record<string, string> = {};

    if (!fullName.trim()) {
      newErrors.fullName = "Enter your full name";
    }
    if (!email.trim() || !isEmailValid) {
      newErrors.email = "Enter a valid email address";
    }
    if (!password || password.length < 8) {
      newErrors.password = "Use at least 8 characters";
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
          ? `Cannot reach server at ${API_BASE_URL}. Check your internet connection or try again in a moment.`
          : err.message;
      setFormError(
        Array.isArray(serverMsg)
          ? serverMsg[0]
          : serverMsg || netMsg || "Could not create your account."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Create account"
      subtitle="Set up your profile and default currency to start splitting with friends."
      activeTab="signup"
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
          label="Full name"
          placeholder="Alice Johnson"
          value={fullName}
          onChangeText={(val) => {
            setFullName(val);
            if (errors.fullName) setErrors((p) => ({ ...p, fullName: "" }));
          }}
          leftIconName="person-outline"
          isValid={isNameValid}
          error={errors.fullName}
        />

        <AuthInput
          label="Email address"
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
          isValid={isEmailValid}
          error={errors.email}
        />

        <AuthInput
          label="Password"
          hint="Min 8 characters"
          placeholder="Create a strong password"
          value={password}
          onChangeText={(val) => {
            setPassword(val);
            if (errors.password) setErrors((p) => ({ ...p, password: "" }));
          }}
          isPassword
          leftIconName="lock-closed-outline"
          error={errors.password}
        />

        {/* Interactive Password Strength Meter */}
        {password.length > 0 ? (
          <View className="flex-row items-center justify-between -mt-2 mb-4 px-1">
            <View className="flex-row flex-1 mr-3 gap-1.5">
              {[1, 2, 3].map((step) => (
                <View
                  key={step}
                  className={cn(
                    "flex-1 h-1.5 rounded-full",
                    strength.score >= step
                      ? strength.barClass
                      : isDark
                      ? "bg-[#23324D]"
                      : "bg-slate-200"
                  )}
                />
              ))}
            </View>
            <Text className={cn("text-[11px] font-bold", strength.textClass)}>
              {strength.label}
            </Text>
          </View>
        ) : null}

        {/* Interactive Currency Selector */}
        <Text
          className={cn(
            "text-xs font-semibold mb-2",
            isDark ? "text-slate-300" : "text-slate-700"
          )}
        >
          Default currency
        </Text>
        <View className="flex-row mb-5">
          {currencyData.map((curr, idx) => {
            const selected = defaultCurrency === curr.code;
            return (
              <Pressable
                key={curr.code}
                onPress={() => setDefaultCurrency(curr.code)}
                className={cn(
                  "flex-1 py-2.5 px-2 rounded-2xl border-[1.5px] items-center justify-center active:scale-95",
                  idx < currencyData.length - 1 ? "mr-2" : "",
                  selected
                    ? "bg-emerald-500 border-emerald-500"
                    : isDark
                    ? "bg-[#0B111E] border-[#23324D]"
                    : "bg-slate-50 border-slate-200"
                )}
              >
                <Text
                  className={cn(
                    "text-base font-extrabold",
                    selected ? "text-white" : "text-emerald-500"
                  )}
                >
                  {curr.symbol}
                </Text>
                <Text
                  className={cn(
                    "text-[11px] font-bold mt-0.5",
                    selected
                      ? "text-white"
                      : isDark
                      ? "text-slate-300"
                      : "text-slate-700"
                  )}
                >
                  {curr.code}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <Button
          label={loading ? "Creating account..." : "Create account"}
          size="lg"
          variant="primary"
          fullWidth
          loading={loading}
          onPress={handleSignup}
        />
      </View>

      {/* Footer */}
      <View className="flex-row items-center justify-center py-2">
        <Text
          className={cn(
            "text-sm",
            isDark ? "text-slate-400" : "text-slate-600"
          )}
        >
          Already have an account?{" "}
        </Text>
        <Pressable
          onPress={() => router.replace("/(auth)/login")}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          className="active:opacity-70"
        >
          <Text className="text-sm font-bold text-emerald-500">Sign in</Text>
        </Pressable>
      </View>
    </AuthShell>
  );
}
