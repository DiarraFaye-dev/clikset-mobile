"use client";

import { useRouter } from "next/navigation";
import { AuthScreenLayout } from "@/components/AuthScreenLayout";
import { Button } from "@/components/Button";
import { Keypad } from "@/components/Keypad";
import { useDigitInput } from "@/hooks/useDigitInput";
import { PHONE_LENGTH } from "@/lib/constants/auth";
import { buildQuery } from "@/lib/nav";

function formatPhone(value: string) {
  const groups = [value.slice(0, 2), value.slice(2, 5), value.slice(5, 7), value.slice(7, 9)];
  return groups.filter((group) => group.length > 0).join(" ");
}

export default function LoginScreen() {
  const router = useRouter();
  const { digits, addDigit, backspace } = useDigitInput(PHONE_LENGTH);
  const canSubmit = digits.length === PHONE_LENGTH;

  const handleSubmit = () => {
    if (!canSubmit) return;
    router.push(
      `/otp${buildQuery({ phone: `+221 ${formatPhone(digits)}`, accountType: "returning" })}`,
    );
  };

  return (
    <AuthScreenLayout
      onBack={() => router.back()}
      footer={
        <Button variant="primary" disabled={!canSubmit} onClick={handleSubmit}>
          Recevoir le code
        </Button>
      }
    >
      <div className="flex flex-col gap-3.5">
        <h1 className="text-[28px] font-bold text-secondary">Bon retour !</h1>
        <p className="text-[15px] leading-[22px] text-text-muted">
          Entrez votre numéro pour recevoir un code de vérification par SMS.
        </p>

        <div className="flex flex-col gap-1.5">
          <span className="text-[13px] font-medium text-text-muted">Numéro de téléphone</span>
          <div className="flex flex-row items-center gap-2.5 rounded-[14px] border-[1.5px] border-action bg-white px-4 py-[15px]">
            <span className="shrink-0 text-[15px] font-semibold text-secondary">+221</span>
            <div className="h-5 w-px shrink-0 bg-border-light" />
            <input
              value={formatPhone(digits)}
              placeholder="77 000 00 00"
              readOnly
              aria-label="Numéro de téléphone"
              className="min-w-0 flex-1 text-[15px] font-medium text-secondary placeholder:text-placeholder outline-none"
            />
          </div>
        </div>

        <p className="text-center text-sm text-text-muted">
          Pas encore de compte ?{" "}
          <button type="button" onClick={() => router.push("/signup")} className="font-semibold text-action">
            Créer un compte
          </button>
        </p>

        <Keypad onKey={addDigit} onBackspace={backspace} />
      </div>
    </AuthScreenLayout>
  );
}
