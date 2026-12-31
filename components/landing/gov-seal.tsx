import { useId } from "react";

export function GovHospitalSeal({ size = 96, className = "" }: { size?: number; className?: string }) {
  const uid = useId().replace(/:/g, "");
  const topArcId = `seal-top-${uid}`;
  const bottomArcId = `seal-bottom-${uid}`;
  const clipId = `seal-clip-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      role="img"
      aria-label="MediCore Hospital Management System Seal"
      className={className}
    >
      <defs>
        <path id={topArcId} d="M 28,100 A 72,72 0 1,1 172,100" />
        <path id={bottomArcId} d="M 172,100 A 72,72 0 0,1 28,100" />
      </defs>

      {/* Outer ring */}
      <circle cx="100" cy="100" r="96" fill="#0b3b78" />
      <circle cx="100" cy="100" r="90" fill="#ffffff" />
      <circle cx="100" cy="100" r="86" fill="#0b3b78" />
      <circle cx="100" cy="100" r="61" fill="#ffffff" />
      <circle cx="100" cy="100" r="57" fill="none" stroke="#0b3b78" strokeWidth="2" />

      {/* Top curved English text */}
      <text
        fill="#ffffff"
        fontSize="13.5"
        fontWeight="700"
        letterSpacing="2.2"
        fontFamily="Noto Sans, Arial, sans-serif"
      >
        <textPath href={`#${topArcId}`} startOffset="50%" textAnchor="middle">
          MEDICORE HMS
        </textPath>
      </text>

      {/* Bottom curved subtitle */}
      <text
        fill="#f7a800"
        fontSize="11"
        fontWeight="700"
        letterSpacing="1.3"
        fontFamily="Noto Sans, Arial, sans-serif"
      >
        <textPath href={`#${bottomArcId}`} startOffset="50%" textAnchor="middle">
          • HEALTHCARE PLATFORM •
        </textPath>
      </text>

      {/* Inner waves + medical cross */}
      <clipPath id={clipId}>
        <circle cx="100" cy="100" r="55" />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <rect x="40" y="40" width="120" height="120" fill="#eef4ff" />
        {/* Stylized harbor waves honoring Mumbai Port Authority deployment */}
        <path
          d="M 40,126 Q 55,118 70,126 T 100,126 T 130,126 T 160,126 L 160,165 L 40,165 Z"
          fill="#0b3b78"
        />
        <path
          d="M 40,136 Q 55,129 70,136 T 100,136 T 130,136 T 160,136"
          fill="none"
          stroke="#f7a800"
          strokeWidth="2.5"
        />
        {/* Rising sun halo behind cross */}
        <circle cx="100" cy="96" r="24" fill="#dbeafe" />
        {/* Medical cross */}
        <rect x="91" y="69" width="18" height="46" rx="3" fill="#0b3b78" />
        <rect x="77" y="83" width="46" height="18" rx="3" fill="#0b3b78" />
        <rect x="94.5" y="72.5" width="11" height="39" rx="1.5" fill="#ffffff" />
        <rect x="80.5" y="86.5" width="39" height="11" rx="1.5" fill="#ffffff" />
        {/* Gold center accent */}
        <circle cx="100" cy="92" r="4.2" fill="#f7a800" />
      </g>

      {/* Side decorative dots */}
      <circle cx="24" cy="100" r="3" fill="#f7a800" />
      <circle cx="176" cy="100" r="3" fill="#f7a800" />
    </svg>
  );
}

export function QrNameplateBadge() {
  const cells = [
    1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1,
    1, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 1,
    1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1,
    1, 0, 0, 0, 1, 0, 1, 1, 1, 0, 0, 0, 1,
    1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1,
    0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0,
    1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1, 1,
    0, 1, 0, 0, 1, 0, 0, 1, 1, 0, 1, 0, 0,
    1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 0, 1, 0,
    1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1,
    1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 0,
    1, 0, 0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1,
    1, 1, 1, 1, 1, 0, 0, 1, 1, 0, 1, 1, 1,
  ];
  return (
    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-md bg-white p-1.5 shadow-sm">
      <div className="grid h-full w-full grid-cols-[repeat(13,minmax(0,1fr))] gap-[0.5px]">
        {cells.map((v, i) => (
          <span key={i} className={v ? "bg-[#0b1941]" : "bg-white"} />
        ))}
      </div>
    </div>
  );
}
