import { Text, TextInput, View, type TextInputProps } from "react-native";

type TextFieldProps = TextInputProps & {
  label: string;
};

export function TextField({ label, className = "", ...props }: TextFieldProps) {
  return (
    <View className="mt-5">
      <Text className="text-[13px] font-semibold text-secondary">{label}</Text>
      <TextInput
        placeholderTextColor="#94a3b8"
        className={`mt-2 w-full rounded-2xl border border-border-light bg-white px-4 py-3.5 text-[17px] text-secondary ${className}`.trim()}
        {...props}
      />
    </View>
  );
}
