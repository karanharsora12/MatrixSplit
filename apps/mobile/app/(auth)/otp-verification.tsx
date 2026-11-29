import React, { useState, useEffect, useRef } from "react";
import { View, Text, Pressable, TextInput, ActivityIndicator } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { AuthShell, dialog } from "@/components";
import { useWatermelonTheme } from "@/theme";

export default function OtpVerificationScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ email?: string }>();
  const { isDark } = useWatermelonTheme();

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [focusedIdx, setFocusedIdx] = useState<number>(0);
  const [timer, setTimer] = useState(30);
  const [loading, setLoading] = useState(false);
  const inputsRef = useRef<(TextInput | null)[]>([]);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleChange = (text: string, index: number) => {
    const cleaned = text.replace(/[^0-9]/g, "");
    if (cleaned.length > 1) {
      const digits = cleaned.slice(0, 6).split("");
      const next = ["", "", "", "", "", ""];
      digits.forEach((d, i) => {
        next[i] = d;
      });
      setOtp(next);
      inputsRef.current[Math.min(digits.length, 5)]?.focus();
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = cleaned;
    setOtp(newOtp);

    if (cleaned && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const code = otp.join("");
    if (code.length < 6) {
      dialog.warning(
        "Incomplete code",
        "Enter all 6 digits of your verification code."
      );
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      dialog.success("Verified", "Email verified successfully.", () =>
        router.replace("/(tabs)")
      );
    }, 1000);
  };

  const handleResend = () => {
    setTimer(30);
    dialog.info(
      "Code resent",
      "A new 6-digit verification code was sent to your email."
    );
  };

  const isComplete = otp.join("").length === 6;

  return (
    <AuthShell
      title="Verify code"
      subtitle={`Enter the 6-digit code sent to ${params.email || "your email"}.`}
    >
      <View className="flex-row justify-between mb-6 mt-2">
        {otp.map((digit, idx) => {
          const isFocused = focusedIdx === idx;
          return (
            <TextInput
              key={idx}
              ref={(ref) => (inputsRef.current[idx] = ref)}
              keyboardType="number-pad"
              maxLength={6}
              value={digit}
              onFocus={() => setFocusedIdx(idx)}
              onChangeText={(val) => handleChange(val, idx)}
              onKeyPress={(e) => handleKeyPress(e, idx)}
              autoFocus={idx === 0}
              style={{
                backgroundColor: isDark ? "#111827" : "#FFFFFF",
                borderColor: isFocused
                  ? "#10B981"
                  : digit
                  ? "#10B981"
                  : isDark
                  ? "#1F2937"
                  : "#E2E8F0",
                borderWidth: isFocused ? 1.5 : 1,
                color: isDark ? "#F8FAFC" : "#0F172A",
              }}
              className="w-12 h-13 rounded-xl text-center text-lg font-bold font-mono"
            />
          );
        })}
      </View>

      <Pressable
        onPress={handleVerify}
        disabled={loading || !isComplete}
        style={({ pressed }) => ({
          backgroundColor: !isComplete
            ? isDark
              ? "#1F2937"
              : "#CBD5E1"
            : pressed
            ? "#059669"
            : "#10B981",
          opacity: loading ? 0.7 : 1,
        })}
        className="h-13 rounded-xl items-center justify-center py-3.5"
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" size="small" />
        ) : (
          <Text style={{ color: "#FFFFFF" }} className="text-base font-semibold">
            Verify
          </Text>
        )}
      </Pressable>

      <View className="items-center mt-6">
        {timer > 0 ? (
          <Text
            style={{ color: isDark ? "#94A3B8" : "#64748B" }}
            className="text-xs"
          >
            Resend code in{" "}
            <Text className="text-emerald-500 font-semibold font-mono">
              {timer}s
            </Text>
          </Text>
        ) : (
          <Pressable
            onPress={handleResend}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            className="active:opacity-70"
          >
            <Text className="text-xs font-semibold text-emerald-500">
              Resend code
            </Text>
          </Pressable>
        )}
      </View>
    </AuthShell>
  );
}
