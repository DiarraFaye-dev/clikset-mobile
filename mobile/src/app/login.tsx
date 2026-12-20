import { Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import { AuthScreenLayout } from "../components/AuthScreenLayout";
import { Button } from "../components/Button";
import { Keypad } from "../components/Keypad";
import { useDigitInput } from "../hooks/useDigitInput";
import { PHONE_LENGTH } from "../constants/auth";

function formatPhone(value: string) {
  const groups = [value.slice(0, 2), value.slice(2, 5), value.slice(5, 7), value.slice(7, 9)];
  return groups.filter((group) => group.length > 0).join(" ");
}

export default function LoginScreen() {
  const { digits, addDigit, backspace } = useDigitInput(PHONE_LENGTH);
  const canSubmit = digits.length === PHONE_LENGTH;

  const handleSubmit = () => {
    if (!canSubmit) return;
    router.push({ pathname: "/otp", params: { phone: `+221 ${formatPhone(digits)}`, accountType: "returning" } });
  };

  return (
    <AuthScreenLayout
      onBack={() => router.back()}
      footer={
        <Button variant="primary" disabled={!canSubmit} onPress={handleSubmit}>
          Recevoir le code
        </Button>
      }
    >
      <View className="gap-3.5">
        <Text className="text-[28px] font-bold text-secondary">Bon retour !</Text>
        <Text className="text-[15px] leading-[22px] text-text-muted">
          Entrez votre numéro pour recevoir un code de vérification par SMS.
        </Text>

        <View className="gap-1.5">
          <Text className="text-[13px] font-medium text-text-muted">Numéro de téléphone</Text>
          <View className="flex-row items-center gap-2.5 rounded-[14px] border-[1.5px] border-action bg-white px-4 py-[15px]">
            <Text className="shrink-0 text-[15px] font-semibold text-secondary">+221</Text>
            <View className="h-5 w-px shrink-0 bg-border-light" />
            <TextInput
              value={formatPhone(digits)}
              placeholder="77 000 00 00"
              editable={false}
              accessibilityLabel="Numéro de téléphone"
              placeholderTextColor="#94a3b8"
              className="min-w-0 flex-1 text-[15px] font-medium text-secondary"
            />
          </View>
        </View>

        <Text className="text-center text-sm text-text-muted">
          Pas encore de compte ?{" "}
          <Text onPress={() => router.push("/signup")} className="font-semibold text-action">
            Créer un compte
          </Text>
        </Text>

        <Keypad onKey={addDigit} onBackspace={backspace} />
      </View>
    </AuthScreenLayout>
  );
}
