import { useCallback, useState } from "react";

export function useDigitInput(maxLength: number) {
  const [digits, setDigits] = useState("");

  const addDigit = useCallback(
    (digit: string) => {
      setDigits((prev) => (prev.length < maxLength ? prev + digit : prev));
    },
    [maxLength],
  );

  const backspace = useCallback(() => {
    setDigits((prev) => prev.slice(0, -1));
  }, []);

  const reset = useCallback(() => setDigits(""), []);

  return { digits, addDigit, backspace, reset };
}
