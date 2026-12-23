type KeypadProps = {
  onKey: (digit: string) => void;
  onBackspace: () => void;
};

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

function Key({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <button
      type="button"
      onClick={onPress}
      className="flex-1 items-center justify-center rounded-xl border border-border-light bg-white py-3 flex active:bg-[#eef2fb]"
    >
      <span className="mx-auto text-[22px] font-medium text-secondary">{label}</span>
    </button>
  );
}

export function Keypad({ onKey, onBackspace }: KeypadProps) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex flex-row gap-2">
        {KEYS.slice(0, 3).map((key) => (
          <Key key={key} label={key} onPress={() => onKey(key)} />
        ))}
      </div>
      <div className="flex flex-row gap-2">
        {KEYS.slice(3, 6).map((key) => (
          <Key key={key} label={key} onPress={() => onKey(key)} />
        ))}
      </div>
      <div className="flex flex-row gap-2">
        {KEYS.slice(6, 9).map((key) => (
          <Key key={key} label={key} onPress={() => onKey(key)} />
        ))}
      </div>
      <div className="flex flex-row gap-2">
        <div className="flex-1 py-3" />
        <Key label="0" onPress={() => onKey("0")} />
        <Key label="⌫" onPress={onBackspace} />
      </div>
    </div>
  );
}
