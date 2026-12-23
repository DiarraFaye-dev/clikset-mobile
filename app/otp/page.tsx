"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { AuthScreenLayout } from "@/components/AuthScreenLayout";
import { Button } from "@/components/Button";
import { Keypad } from "@/components/Keypad";
import { OtpBoxes } from "@/components/OtpBoxes";
import { Toast } from "@/components/Toast";
import { useDigitInput } from "@/hooks/useDigitInput";
import { useResendCountdown } from "@/hooks/useResendCountdown";
import { useToast } from "@/hooks/useToast";
import { OTP_LENGTH, RESEND_SECONDS } from "@/lib/constants/auth";
import { safeTop } from "@/lib/safe-area";
import { buildQuery } from "@/lib/nav";
import appIcon from "../../assets/images/notification-icon.png";

const DEFAULT_PHONE = "+221 77 000 00 00";

function generateOtpCode(length: number) {
  let code = "";
  for (let i = 0; i < length; i++) code += Math.floor(Math.random() * 10);
  return code;
}

type SmsNotification = {
  code: string;
};

function OtpScreenInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const phone = searchParams.get("phone") ?? DEFAULT_PHONE;
  const accountType = searchParams.get("accountType");

  const { message, showToast } = useToast();
  const { digits: code, addDigit, backspace, reset } = useDigitInput(OTP_LENGTH);
  const { label: resendLabel, canResend, start: restartResendCountdown } = useResendCountdown(RESEND_SECONDS);

  const [verifying, setVerifying] = useState(false);
  const [notification, setNotification] = useState<SmsNotification | null>(null);
  const [notificationVisible, setNotificationVisible] = useState(false);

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
      router.replace(`/home${buildQuery({ accountType: accountType ?? "new" })}`);
    }, 900);
    timersRef.current.push(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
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

  const simulateIncomingSms = useCallback(() => {
    clearSmsTimers();
    const sentCode = generateOtpCode(OTP_LENGTH);
    reset();

    const t1 = setTimeout(() => {
      setNotification({ code: sentCode });
      setNotificationVisible(true);
      const t2 = setTimeout(() => autoFillCode(sentCode), 550);
      const t3 = setTimeout(() => setNotificationVisible(false), 4200);
      timersRef.current.push(t2, t3);
    }, 1400);
    timersRef.current.push(t1);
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
            <div
              aria-live="polite"
              className="absolute z-20 transition-all duration-[450ms] ease-out"
              style={{
                left: 16,
                right: 16,
                top: safeTop(10),
                opacity: notificationVisible ? 1 : 0,
                transform: `translateY(${notificationVisible ? 0 : -60}px)`,
              }}
            >
              <div
                className="flex flex-row gap-2.5 rounded-[20px] border border-[#e0e8f5] bg-white p-3"
                style={{ boxShadow: "0 6px 16px rgba(15,31,61,0.18)" }}
              >
                <Image src={appIcon} alt="" width={30} height={30} className="rounded-[7.5px] object-cover" />
                <div className="min-w-0 flex-1 flex flex-col gap-0.5">
                  <span className="text-[11px] font-medium text-text-muted">MESSAGES · maintenant</span>
                  <span className="text-sm font-semibold text-secondary">ClikSet</span>
                  <span className="text-[13px] leading-[17px] text-secondary">
                    Votre code de vérification est {notification.code}. Ne le partagez avec personne.
                  </span>
                </div>
              </div>
            </div>
          )
        }
        footer={
          <Button
            variant="primary"
            disabled={verifying || code.length !== OTP_LENGTH}
            onClick={() => {
              if (code.length === OTP_LENGTH) verifyNow();
            }}
          >
            {verifying ? "Vérification..." : "Vérifier"}
          </Button>
        }
      >
        <div className="flex flex-col gap-3.5">
          <h1 className="text-[28px] font-bold text-secondary">Vérification</h1>
          <p className="text-[15px] leading-[22px] text-text-muted">
            Saisissez le code à 4 chiffres envoyé au {phone}.
          </p>

          <OtpBoxes value={code} length={OTP_LENGTH} />

          <p className="text-center text-[13px] text-text-muted">
            Vous n&apos;avez rien reçu ?{" "}
            <button
              type="button"
              onClick={handleResend}
              className={canResend ? "font-semibold text-action" : "font-semibold text-placeholder"}
            >
              {resendLabel}
            </button>
          </p>

          <Keypad onKey={handleKey} onBackspace={handleBackspace} />
        </div>
      </AuthScreenLayout>

      <Toast message={message} />
    </>
  );
}

export default function OtpScreen() {
  return (
    <Suspense fallback={null}>
      <OtpScreenInner />
    </Suspense>
  );
}
