export default function Logo({ size = "lg" }: { size?: "sm" | "lg" }) {
  const dims = size === "sm" ? 64 : 100;

  return (
    <div className="flex flex-col items-center gap-2">
      {/* Circular gold logo with house + person */}
      <div
        className="relative rounded-full bg-gold flex items-center justify-center shadow-lg shadow-gold/20"
        style={{ width: dims, height: dims }}
      >
        <svg
          width={dims * 0.55}
          height={dims * 0.55}
          viewBox="0 0 48 48"
          fill="none"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* House */}
          <path d="M6 20 24 4l18 16" />
          <path d="M10 20v20h28V20" />
          {/* Door */}
          <path d="M20 40V28h8v12" />
          {/* Person with broom */}
          <circle cx="30" cy="18" r="4" />
          <path d="M22 34c0-4 4-6 8-6s8 2 8 6" />
          <path d="M30 22v5" />
          <path d="M26 24h8" />
        </svg>
      </div>
    </div>
  );
}
