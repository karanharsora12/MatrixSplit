import React, { useState, useEffect, useRef } from "react";
import { View, Text, Pressable, TextInput } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { AuthShell, Button, dialog } from "@/components";
import { useWatermelonTheme } from "@/theme";
import { cn } from "@/lib/utils";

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
      // Support pasting full 6-digit code
      const digits = cleaned.slice(0, 6).split("");
      const next = ["", "", "", "", "", ""];
      digits.forEach((d, i) => {
        next[i] = d;
      });
      setOtp(next);
      const target = Math.min(digits.length, 5);
      inputsRef.current[target]?.focus();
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
      subtitle={`Enter the 6-digit verification code sent to ${
        params.email || "your email"
      }.`}
    >
      <View
        className={cn(
          "rounded-3xl p-5 border mb-5",
          isDark
            ? "bg-[#141D2E] border-[#23324D]"
            : "bg-white border-slate-200 shadow-sm"
        )}
      >
        <View className="flex-row justify-between mb-6">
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
                className={cn(
                  "w-12 h-14 rounded-2xl border-[1.5px] text-center text-xl font-extrabold font-mono",
                  isDark ? "bg-[#0B111E] text-white" : "bg-slate-50 text-slate-900",
                  isFocused
                    ? "border-emerald-500"
                    : digit
                    ? "border-emerald-500/60"
                    : isDark
                    ? "border-[#23324D]"
                    : "border-slate-200"
                )}
              />
            );
          })}
        </View>

        <Button
          label={loading ? "Verifying..." : "Verify & continue"}
          size="lg"
          variant="primary"
          fullWidth
          disabled={!isComplete}
          loading={loading}
          onPress={handleVerify}
        />

        <View className="items-center mt-5">
          {timer > 0 ? (
            <Text
              className={cn(
                "text-xs",
                isDark ? "text-slate-400" : "text-slate-500"
              )}
            >
              Resend code in{" "}
              <Text className="text-emerald-500 font-bold font-mono">
                {timer}s
              </Text>
            </Text>
          ) : (
            <Pressable
              onPress={handleResend}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
              className="active:opacity-70"
            >
              <Text className="text-xs font-bold text-emerald-500">
                Resend verification code
              </Text>
            </Pressable>
          )}
        </View>
      </View>
    </AuthShell>
  );
}
