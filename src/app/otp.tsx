import { useCallback, useEffect, useRef, useState } from "react";
import { Animated, Text, View } from "react-native";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AuthScreenLayout } from "../components/AuthScreenLayout";
import { Button } from "../components/Button";
import { Keypad } from "../components/Keypad";
import { OtpBoxes } from "../components/OtpBoxes";
import { Toast } from "../components/Toast";
import { useDigitInput } from "../hooks/useDigitInput";
import { useResendCountdown } from "../hooks/useResendCountdown";
import { useToast } from "../hooks/useToast";
import { OTP_LENGTH, RESEND_SECONDS } from "../constants/auth";

const DEFAULT_PHONE = "+221 77 000 00 00";
const appIcon = require("../../assets/images/notification-icon.png") as number;

function generateOtpCode(length: number) {
  let code = "";
  for (let i = 0; i < length; i++) code += Math.floor(Math.random() * 10);
  return code;
}

type SmsNotification = {
  code: string;
  visible: boolean;
};

export default function OtpScreen() {
  const insets = useSafeAreaInsets();
  const { phone: phoneParam, accountType } = useLocalSearchParams<{ phone?: string; accountType?: string }>();
  const phone = phoneParam ?? DEFAULT_PHONE;

  const { message, showToast } = useToast();
  const { digits: code, addDigit, backspace, reset } = useDigitInput(OTP_LENGTH);
  const { label: resendLabel, canResend, start: restartResendCountdown } = useResendCountdown(RESEND_SECONDS);

  const [verifying, setVerifying] = useState(false);
  const [notification, setNotification] = useState<SmsNotification | null>(null);
  const [notificationTranslate] = useState(() => new Animated.Value(0));

  const verifyingRef = useRef(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearSmsTimers = useCallback(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }, []);

  const verifyNow = useCallback(() => {
    if (verifyingRef.current) return;
    verifyingRef.current = true;
    setVerifying(true);
    const t = setTimeout(() => {
      verifyingRef.current = false;
      setVerifying(false);
      router.replace({ pathname: "/home", params: { accountType: accountType ?? "new" } });
    }, 900);
    timersRef.current.push(t);
  }, [accountType]);

  const autoFillCode = useCallback(
    (value: string) => {
      if (verifyingRef.current) return;
      reset();
      value.split("").forEach((digit, index) => {
        const t = setTimeout(() => {
          addDigit(digit);
          if (index === value.length - 1) {
            const t2 = setTimeout(verifyNow, 250);
            timersRef.current.push(t2);
          }
        }, index * 140);
        timersRef.current.push(t);
      });
    },
    [addDigit, reset, verifyNow],
  );

  const setNotificationVisible = useCallback(
    (visible: boolean) => {
      Animated.timing(notificationTranslate, {
        toValue: visible ? 1 : 0,
        duration: 450,
        useNativeDriver: true,
      }).start();
    },
    [notificationTranslate],
  );

  const simulateIncomingSms = useCallback(() => {
    clearSmsTimers();
    const sentCode = generateOtpCode(OTP_LENGTH);
    reset();

    const t1 = setTimeout(() => {
      setNotification({ code: sentCode, visible: true });
      setNotificationVisible(true);
      const t2 = setTimeout(() => autoFillCode(sentCode), 550);
      const t3 = setTimeout(() => setNotificationVisible(false), 4200);
      timersRef.current.push(t2, t3);
    }, 1400);
    timersRef.current.push(t1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoFillCode, clearSmsTimers, reset]);

  useEffect(() => {
    restartResendCountdown();
    simulateIncomingSms();
    return () => clearSmsTimers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleKey = (digit: string) => {
    if (verifying || code.length >= OTP_LENGTH) return;
    clearSmsTimers();
    setNotificationVisible(false);
    addDigit(digit);
    if (code.length + 1 === OTP_LENGTH) {
      const t = setTimeout(verifyNow, 300);
      timersRef.current.push(t);
    }
  };

  const handleBackspace = () => {
    if (verifying) return;
    clearSmsTimers();
    backspace();
  };

  const handleResend = () => {
    if (!canResend) return;
    restartResendCountdown();
    showToast("Nouveau code envoyé (simulation)");
    simulateIncomingSms();
  };

  return (
    <>
      <AuthScreenLayout
        onBack={() => router.back()}
        topBarExtra={
          notification && (
            <Animated.View
              accessibilityLiveRegion="polite"
              style={{
                position: "absolute",
                left: 16,
                right: 16,
                top: 10 + insets.top,
                zIndex: 20,
                opacity: notificationTranslate,
                transform: [
                  {
                    translateY: notificationTranslate.interpolate({
                      inputRange: [0, 1],
                      outputRange: [-60, 0],
                    }),
                  },
                ],
              }}
            >
              <View
                className="flex-row gap-2.5 rounded-[20px] border border-[#e0e8f5] bg-white p-3"
                style={{
                  shadowColor: "#0f1f3d",
                  shadowOffset: { width: 0, height: 6 },
                  shadowOpacity: 0.18,
                  shadowRadius: 16,
                  elevation: 6,
                }}
              >
                <Image source={appIcon} style={{ width: 30, height: 30, borderRadius: 7.5 }} contentFit="cover" />
                <View className="min-w-0 flex-1 gap-0.5">
                  <Text className="text-[11px] font-medium text-text-muted">MESSAGES · maintenant</Text>
                  <Text className="text-sm font-semibold text-secondary">ClikSet</Text>
                  <Text className="text-[13px] leading-[17px] text-secondary">
                    Votre code de vérification est {notification.code}. Ne le partagez avec personne.
                  </Text>
                </View>
              </View>
            </Animated.View>
          )
        }
        footer={
          <Button
            variant="primary"
            disabled={verifying || code.length !== OTP_LENGTH}
            onPress={() => {
              if (code.length === OTP_LENGTH) verifyNow();
            }}
          >
            {verifying ? "Vérification..." : "Vérifier"}
          </Button>
        }
      >
        <View className="gap-3.5">
          <Text className="text-[28px] font-bold text-secondary">Vérification</Text>
          <Text className="text-[15px] leading-[22px] text-text-muted">
            Saisissez le code à 4 chiffres envoyé au {phone}.
          </Text>

          <OtpBoxes value={code} length={OTP_LENGTH} />

          <Text className="text-center text-[13px] text-text-muted">
            Vous n&apos;avez rien reçu ?{" "}
            <Text
              onPress={handleResend}
              className={canResend ? "font-semibold text-action" : "font-semibold text-placeholder"}
            >
              {resendLabel}
            </Text>
          </Text>

          <Keypad onKey={handleKey} onBackspace={handleBackspace} />
        </View>
      </AuthScreenLayout>

      <Toast message={message} />
    </>
  );
}
