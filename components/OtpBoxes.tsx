type OtpBoxesProps = {
  value: string;
  length: number;
};

export function OtpBoxes({ value, length }: OtpBoxesProps) {
  return (
    <div className="flex flex-row gap-3" aria-label={`Code de vérification à ${length} chiffres`}>
      {Array.from({ length }).map((_, index) => (
        <div
          key={index}
          className="flex-1 flex items-center justify-center rounded-xl border-[1.5px] border-action bg-white py-3.5"
        >
          <span className="text-[22px] font-bold text-secondary">{value[index] ?? ""}</span>
        </div>
      ))}
    </div>
  );
}
