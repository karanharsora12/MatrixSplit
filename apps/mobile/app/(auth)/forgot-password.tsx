import React, { useState } from "react";
import { View, Text, Pressable, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { AuthShell, AuthInput, dialog } from "@/components";
import { useWatermelonTheme } from "@/theme";
import { apiClient } from "../../src/services/api";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const { isDark } = useWatermelonTheme();

  const [step, setStep] = useState<"request_otp" | "reset_password">(
    "request_otp"
  );
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState("");

  const handleRequestOtp = async () => {
    setFormError("");
    if (!email.trim() || !EMAIL_REGEX.test(email.trim())) {
      setFormError("Enter a valid registered email address.");
      return;
    }

    setLoading(true);
    try {
      const res = await apiClient.post("/auth/forgot-password", {
        email: email.trim(),
      });
      if (res.data?.debugOtp) {
        dialog.info("Demo OTP", `Your reset OTP is: ${res.data.debugOtp}`);
      } else {
        dialog.success(
          "Code sent",
          "Check your inbox for the 6-digit verification code."
        );
      }
      setStep("reset_password");
    } catch (err: any) {
      setFormError(
        err.response?.data?.message || "Could not send verification code."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async () => {
    setFormError("");
    if (!otp.trim() || otp.trim().length < 6) {
      setFormError("Enter the 6-digit verification code.");
      return;
    }
    if (!newPassword || newPassword.length < 8) {
      setFormError("Password must be at least 8 characters.");
      return;
    }

    setLoading(true);
    try {
      await apiClient.post("/auth/reset-password", {
        email: email.trim(),
        otp: otp.trim(),
        newPassword,
      });

      dialog.success(
        "Password updated",
        "Your password has been reset. Sign in with your new password.",
        () => router.replace("/(auth)/login")
      );
    } catch (err: any) {
      setFormError(
        err.response?.data?.message || "Verification code is invalid or expired."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Reset password"
      subtitle={
        step === "request_otp"
          ? "Enter your email to receive a 6-digit verification code."
          : `Enter the code sent to ${email.trim()} and your new password.`
      }
      onBack={() => {
        if (step === "reset_password") {
          setFormError("");
          setStep("request_otp");
        } else if (router.canGoBack()) {
          router.back();
        } else {
          router.replace("/(auth)/login");
        }
      }}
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

      {step === "request_otp" ? (
        <>
          <AuthInput
            label="Email"
            placeholder="you@example.com"
            value={email}
            onChangeText={(val) => {
              setEmail(val);
              if (formError) setFormError("");
            }}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            leftIconName="mail-outline"
          />

          <Pressable
            onPress={handleRequestOtp}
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
                Send code
              </Text>
            )}
          </Pressable>
        </>
      ) : (
        <>
          <AuthInput
            label="6-digit code"
            placeholder="123456"
            value={otp}
            onChangeText={(val) => {
              setOtp(val);
              if (formError) setFormError("");
            }}
            keyboardType="number-pad"
            maxLength={6}
            leftIconName="shield-outline"
          />

          <AuthInput
            label="New password"
            placeholder="Min 8 characters"
            value={newPassword}
            onChangeText={(val) => {
              setNewPassword(val);
              if (formError) setFormError("");
            }}
            isPassword
            leftIconName="lock-closed-outline"
          />

          <Pressable
            onPress={handleResetPassword}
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

          <Pressable
            onPress={handleRequestOtp}
            className="mt-4 py-1 items-center active:opacity-70"
          >
            <Text className="text-xs font-semibold text-emerald-500">
              Resend code
            </Text>
          </Pressable>
        </>
      )}

      <View className="flex-row items-center justify-center mt-6">
        <Text
          style={{ color: isDark ? "#94A3B8" : "#64748B" }}
          className="text-sm"
        >
          Remembered your password?{" "}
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
