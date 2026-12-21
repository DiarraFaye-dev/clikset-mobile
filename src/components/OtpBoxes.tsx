import { Text, View } from "react-native";

type OtpBoxesProps = {
  value: string;
  length: number;
};

export function OtpBoxes({ value, length }: OtpBoxesProps) {
  return (
    <View className="flex-row gap-3" accessibilityLabel={`Code de vérification à ${length} chiffres`}>
      {Array.from({ length }).map((_, index) => (
        <View
          key={index}
          className="flex-1 items-center justify-center rounded-xl border-[1.5px] border-action bg-white py-3.5"
        >
          <Text className="text-[22px] font-bold text-secondary">{value[index] ?? ""}</Text>
        </View>
      ))}
    </View>
  );
}
