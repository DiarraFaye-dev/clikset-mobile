export function PinIcon({ size = 14, color = "#2563eb" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none">
      <path
        d="M11.6667 5.83333C11.6667 9.33333 7 12.8333 7 12.8333C7 12.8333 2.33333 9.33333 2.33333 5.83333C2.33333 4.59566 2.825 3.40867 3.70017 2.5335C4.57534 1.65833 5.76232 1.16667 7 1.16667C8.23768 1.16667 9.42466 1.65833 10.2998 2.5335C11.175 3.40867 11.6667 4.59566 11.6667 5.83333Z"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke={color}
      />
      <path
        d="M8.75 5.83333C8.75 6.79983 7.9665 7.58333 7 7.58333C6.0335 7.58333 5.25 6.79983 5.25 5.83333C5.25 4.86684 6.0335 4.08333 7 4.08333C7.9665 4.08333 8.75 4.86684 8.75 5.83333Z"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke={color}
      />
    </svg>
  );
}

export function QrGlyph({ size = 150 }: { size?: number }) {
  const QR_MARKERS: [number, number][] = [
    [9, 9],
    [121, 9],
    [9, 121],
  ];
  const QR_MODULES: [number, number][] = [
    [93, 9],
    [93, 37],
    [93, 51],
    [93, 65],
    [93, 79],
    [9, 93],
    [23, 93],
    [51, 93],
    [93, 93],
    [163, 93],
    [177, 93],
    [93, 107],
    [107, 107],
    [135, 107],
    [177, 107],
    [107, 121],
    [149, 121],
    [163, 121],
    [177, 121],
    [93, 135],
    [107, 135],
    [121, 135],
    [177, 135],
    [121, 149],
    [149, 149],
    [163, 149],
    [107, 163],
    [149, 163],
    [163, 163],
    [93, 177],
    [107, 177],
    [135, 177],
    [177, 177],
  ];

  const scale = size / 200;
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      {QR_MARKERS.map(([left, top]) => (
        <div
          key={`marker-${left}-${top}`}
          style={{
            position: "absolute",
            left: left * scale,
            top: top * scale,
            width: 70 * scale,
            height: 70 * scale,
            backgroundColor: "#0f1f3d",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 14 * scale,
              top: 14 * scale,
              width: 42 * scale,
              height: 42 * scale,
              backgroundColor: "white",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 14 * scale,
                top: 14 * scale,
                width: 14 * scale,
                height: 14 * scale,
                backgroundColor: "#0f1f3d",
              }}
            />
          </div>
        </div>
      ))}
      {QR_MODULES.map(([left, top]) => (
        <div
          key={`module-${left}-${top}`}
          style={{
            position: "absolute",
            left: left * scale,
            top: top * scale,
            width: 14 * scale,
            height: 14 * scale,
            backgroundColor: "#0f1f3d",
          }}
        />
      ))}
    </div>
  );
}

export function CheckBadgeIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M5 12L9.83333 17L19 7" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" stroke="white" />
    </svg>
  );
}

export function BigCheckIcon({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none">
      <path
        d="M9.16667 22L18.3333 31.1667L34.8333 12.8333"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="white"
      />
    </svg>
  );
}
