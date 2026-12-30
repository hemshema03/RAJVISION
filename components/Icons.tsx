type IconName = "router" | "tv" | "bundle" | "arrow" | "phone" | "pin" | "menu";

export default function Icon({
  name,
  size = 22,
}: {
  name: IconName;
  size?: number;
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  if (name === "router") {
    return (
      <svg {...common}>
        <path d="M5 17v-2a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2" />
        <path d="M4 17h16v3H4zM8 16h.01M12 16h.01M16 16h.01" />
        <path d="M8.5 9.5a5 5 0 0 1 7 0M6 7a8.5 8.5 0 0 1 12 0" />
      </svg>
    );
  }

  if (name === "tv") {
    return (
      <svg {...common}>
        <rect x="3" y="5" width="18" height="13" rx="1.5" />
        <path d="m8 22 4-4 4 4M8 2l4 3 4-3" />
      </svg>
    );
  }

  if (name === "bundle") {
    return (
      <svg {...common}>
        <rect x="2.5" y="5" width="12" height="10" rx="1.5" />
        <path d="m6 19 2.5-4 2.5 4M18 10a3.5 3.5 0 0 1 3.5 3.5V18h-8v-4.5A3.5 3.5 0 0 1 17 10h1Z" />
        <path d="M16 8.5a5.5 5.5 0 0 1 4 0" />
      </svg>
    );
  }

  if (name === "arrow") {
    return (
      <svg {...common}>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    );
  }

  if (name === "phone") {
    return (
      <svg {...common}>
        <path d="M7.5 3.5h-3A1.5 1.5 0 0 0 3 5c0 8.84 7.16 16 16 16a1.5 1.5 0 0 0 1.5-1.5v-3l-4.5-2-2 2a13.6 13.6 0 0 1-6.5-6.5l2-2-2-4.5Z" />
      </svg>
    );
  }

  if (name === "pin") {
    return (
      <svg {...common}>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}
