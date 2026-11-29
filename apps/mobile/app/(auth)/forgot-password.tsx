import React, { useState } from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { AuthShell, AuthInput, Button, dialog } from "@/components";
import { useWatermelonTheme } from "@/theme";
import { apiClient } from "../../src/services/api";
import { cn } from "@/lib/utils";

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

  const isEmailValid = EMAIL_REGEX.test(email.trim());

  const handleRequestOtp = async () => {
    setFormError("");
    if (!email.trim() || !isEmailValid) {
      setFormError("Enter the registered email address for your account.");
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
      setFormError("New password must be at least 8 characters.");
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

  const stepProgress = (
    <View className="flex-row items-center">
      <View
        className={cn(
          "h-1.5 rounded-full mr-2",
          step === "request_otp" ? "w-8 bg-emerald-500" : "w-3 bg-emerald-500/40"
        )}
      />
      <View
        className={cn(
          "h-1.5 rounded-full mr-2.5",
          step === "reset_password"
            ? "w-8 bg-emerald-500"
            : isDark
            ? "w-3 bg-[#23324D]"
            : "w-3 bg-slate-200"
        )}
      />
      <Text
        className={cn(
          "text-xs font-semibold",
          isDark ? "text-slate-400" : "text-slate-500"
        )}
      >
        Step {step === "request_otp" ? "1" : "2"} of 2
      </Text>
    </View>
  );

  return (
    <AuthShell
      title="Reset password"
      subtitle={
        step === "request_otp"
          ? "Enter your account email and we will send a 6-digit verification code."
          : `Enter the 6-digit code sent to ${email.trim()} and choose a new password.`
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
      headerAccessory={stepProgress}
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

        {step === "request_otp" ? (
          <>
            <AuthInput
              label="Email address"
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
              isValid={isEmailValid}
            />

            <Button
              label={loading ? "Sending code..." : "Send verification code"}
              size="lg"
              variant="primary"
              fullWidth
              loading={loading}
              onPress={handleRequestOtp}
            />
          </>
        ) : (
          <>
            <AuthInput
              label="Verification code"
              hint="6 digits"
              placeholder="123456"
              value={otp}
              onChangeText={(val) => {
                setOtp(val);
                if (formError) setFormError("");
              }}
              keyboardType="number-pad"
              maxLength={6}
              leftIconName="shield-outline"
              isValid={otp.trim().length === 6}
            />

            <AuthInput
              label="New password"
              hint="Min 8 characters"
              placeholder="Enter new password"
              value={newPassword}
              onChangeText={(val) => {
                setNewPassword(val);
                if (formError) setFormError("");
              }}
              isPassword
              leftIconName="lock-closed-outline"
            />

            <Button
              label={loading ? "Saving password..." : "Save new password"}
              size="lg"
              variant="primary"
              fullWidth
              loading={loading}
              onPress={handleResetPassword}
            />

            <Pressable
              onPress={handleRequestOtp}
              className="mt-4 py-1 items-center active:opacity-70"
            >
              <Text className="text-xs font-bold text-emerald-500">
                Didn't receive a code? Resend OTP
              </Text>
            </Pressable>
          </>
        )}
      </View>

      <View className="flex-row items-center justify-center py-2">
        <Text
          className={cn(
            "text-sm",
            isDark ? "text-slate-400" : "text-slate-600"
          )}
        >
          Remembered your password?{" "}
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
