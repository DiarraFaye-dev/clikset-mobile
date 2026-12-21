import { Pressable, Text, View } from "react-native";

type KeypadProps = {
  onKey: (digit: string) => void;
  onBackspace: () => void;
};

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

function Key({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      className="flex-1 items-center justify-center rounded-xl border border-border-light bg-white py-3 active:bg-[#eef2fb]"
    >
      <Text className="text-[22px] font-medium text-secondary">{label}</Text>
    </Pressable>
  );
}

export function Keypad({ onKey, onBackspace }: KeypadProps) {
  return (
    <View className="gap-1">
      <View className="flex-row gap-2">
        {KEYS.slice(0, 3).map((key) => (
          <Key key={key} label={key} onPress={() => onKey(key)} />
        ))}
      </View>
      <View className="flex-row gap-2">
        {KEYS.slice(3, 6).map((key) => (
          <Key key={key} label={key} onPress={() => onKey(key)} />
        ))}
      </View>
      <View className="flex-row gap-2">
        {KEYS.slice(6, 9).map((key) => (
          <Key key={key} label={key} onPress={() => onKey(key)} />
        ))}
      </View>
      <View className="flex-row gap-2">
        <View className="flex-1 py-3" />
        <Key label="0" onPress={() => onKey("0")} />
        <Key label="⌫" onPress={onBackspace} />
      </View>
    </View>
  );
}
