interface AtomIconProps {
  className?: string;
  strokeGradientId?: string;
}

export default function AtomIcon({ className, strokeGradientId }: AtomIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke={strokeGradientId ? `url(#${strokeGradientId})` : "currentColor"}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="2" />
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      <circle cx="12" cy="12" r="8" opacity="0.3" />
    </svg>
  );
}

