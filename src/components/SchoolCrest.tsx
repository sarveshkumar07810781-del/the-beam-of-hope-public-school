interface SchoolCrestProps {
  className?: string;
  inverted?: boolean;
}

export function SchoolCrest({ className = 'h-10 w-10', inverted = false }: SchoolCrestProps) {
  const shieldFill = inverted ? '#FFFFFF' : '#0F2557';
  const shieldStroke = '#F59E0B';
  const detailStroke = inverted ? '#0F2557' : '#FFFFFF';
  const sunFill = '#F59E0B';

  return (
    <svg
      viewBox="0 0 48 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M24 3L6 9.5V24.5C6 35.8 13.7 45.2 24 49C34.3 45.2 42 35.8 42 24.5V9.5L24 3Z"
        fill={shieldFill}
        stroke={shieldStroke}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M24 10.5V14.5M16.5 13.5L19 16.5M31.5 13.5L29 16.5M13 20.5H16.5M31.5 20.5H35"
        stroke={sunFill}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M18.5 23.5C18.5 20.46 20.96 18 24 18C27.04 18 29.5 20.46 29.5 23.5"
        fill={sunFill}
      />
      <path
        d="M13 26.5C16.2 25.4 20.3 25.8 24 28.2C27.7 25.8 31.8 25.4 35 26.5V35.5C31.8 34.4 27.7 34.8 24 37.2C20.3 34.8 16.2 34.4 13 35.5V26.5Z"
        stroke={detailStroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M24 28.2V37.2"
        stroke={detailStroke}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="24" cy="42.5" r="1.75" fill={sunFill} />
    </svg>
  );
}
