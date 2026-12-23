"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AuthScreenLayout } from "@/components/AuthScreenLayout";
import { Button } from "@/components/Button";
import { TextField } from "@/components/TextField";
import { PHONE_LENGTH } from "@/lib/constants/auth";
import { setCurrentUserName } from "@/lib/constants/currentUser";
import { resetVehicles } from "@/lib/constants/vehicles";
import { buildQuery } from "@/lib/nav";

function formatPhone(value: string) {
  const groups = [value.slice(0, 2), value.slice(2, 5), value.slice(5, 7), value.slice(7, 9)];
  return groups.filter((group) => group.length > 0).join(" ");
}

function onlyDigits(value: string, maxLength: number) {
  return value.replace(/\D/g, "").slice(0, maxLength);
}

export default function SignupScreen() {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phoneDigits, setPhoneDigits] = useState("");
  const [accepted, setAccepted] = useState(false);

  const canSubmit =
    firstName.trim().length > 0 && lastName.trim().length > 0 && phoneDigits.length === PHONE_LENGTH && accepted;

  const handleSubmit = () => {
    if (!canSubmit) return;
    setCurrentUserName(firstName.trim(), lastName.trim());
    resetVehicles();
    router.push(`/otp${buildQuery({ phone: `+221 ${formatPhone(phoneDigits)}`, accountType: "new" })}`);
  };

  return (
    <AuthScreenLayout
      onBack={() => router.back()}
      footer={
        <Button variant="primary" disabled={!canSubmit} onClick={handleSubmit}>
          Créer mon compte
        </Button>
      }
    >
      <h1 className="text-[28px] font-bold text-secondary">Créer un compte</h1>
      <p className="mt-3 text-[15px] leading-[22px] text-text-muted">Quelques informations pour commencer.</p>

      <TextField
        label="Prénom"
        placeholder="Ex. Moussa"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
        autoComplete="given-name"
      />

      <TextField
        label="Nom"
        placeholder="Ex. Ndiaye"
        value={lastName}
        onChange={(e) => setLastName(e.target.value)}
        autoComplete="family-name"
      />

      <TextField
        label="Numéro de téléphone"
        placeholder="77 000 00 00"
        inputMode="numeric"
        value={formatPhone(phoneDigits)}
        onChange={(e) => setPhoneDigits(onlyDigits(e.target.value, PHONE_LENGTH))}
        autoComplete="tel"
      />

      <button
        type="button"
        onClick={() => setAccepted((prev) => !prev)}
        className="mt-5 flex w-full flex-row items-start gap-3 text-left"
      >
        <span
          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 ${
            accepted ? "border-action bg-action" : "border-border-light bg-white"
          }`}
        >
          {accepted && <span className="text-xs font-bold text-white">✓</span>}
        </span>
        <span className="flex-1 text-sm text-text-muted">J&apos;accepte les conditions d&apos;utilisation</span>
      </button>

      <p className="mt-5 text-center text-sm text-text-muted">
        Déjà un compte ?{" "}
        <button type="button" onClick={() => router.push("/login")} className="font-bold text-action">
          Se connecter
        </button>
      </p>
    </AuthScreenLayout>
  );
}
