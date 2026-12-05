type Props = { name: "instagram" | "pinterest" | "tiktok" | "youtube"; className?: string };

export function SocialIcon({ name, className }: Props) {
  const common = { className, width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", "aria-hidden": true } as const;
  switch (name) {
    case "instagram":
      return (
        <svg {...common} stroke="currentColor" strokeWidth="1.6">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "pinterest":
      return (
        <svg {...common} stroke="currentColor" strokeWidth="1.6">
          <circle cx="12" cy="12" r="9" />
          <path d="M10.6 20.6 12.3 13.4M11.3 15.6c.5.9 1.4 1.3 2.4 1.3 2.4 0 3.8-2.2 3.8-4.8C17.5 9.3 15.3 7 12.3 7 9 7 7 9.4 7 12c0 1.1.4 2 1.1 2.5" strokeLinecap="round" />
        </svg>
      );
    case "tiktok":
      return (
        <svg {...common} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 3v11.2a3.8 3.8 0 1 1-3.8-3.8" />
          <path d="M14 3c.4 2.6 2.2 4.4 5 4.7" />
        </svg>
      );
    case "youtube":
      return (
        <svg {...common} stroke="currentColor" strokeWidth="1.6">
          <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
          <path d="m10.2 9.3 4.6 2.7-4.6 2.7z" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}
