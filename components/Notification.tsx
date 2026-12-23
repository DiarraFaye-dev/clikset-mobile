import Image from "next/image";

type NotificationProps = {
  title: string;
  message: string;
  time?: string;
  className?: string;
};

export function Notification({ title, message, time, className = "" }: NotificationProps) {
  return (
    <div
      className={`flex items-start gap-3 rounded-[18px] border border-border-light bg-white px-3.5 py-3 ${className}`}
      style={{ boxShadow: "0 6px 16px rgba(0,0,0,0.12)" }}
    >
      <div className="flex-[0_0_44px] self-start overflow-hidden rounded-[10px]" style={{ width: 44, height: 44 }}>
        <Image src="/icon-512.png" alt="" width={44} height={44} className="block h-full w-full object-cover" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        {time && <span className="text-[11px] font-medium text-text-muted">{time}</span>}
        <span className="text-sm font-semibold text-secondary">{title}</span>
        <span className="text-[13px] leading-[17px] text-secondary">{message}</span>
      </div>
    </div>
  );
}
