import React from "react";

export function AwsSbgBadge({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="8"
        fill="#15131D"
        stroke="#FF5C7A"
        strokeWidth="1.5"
      />
      <path
        d="M9 17.5C9 15 11 13.5 13.2 13.5C13.8 11.2 15.8 9.8 18 10.2C20.4 10.6 22 12.6 22 15C23.4 15.4 24 16.6 23.6 18C23.3 19 22.3 19.6 21.2 19.6H11.2C9.9 19.6 9 18.7 9 17.5Z"
        stroke="#F4F1EA"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 22.5C12.8 25.2 19.2 25.2 23.5 22.5"
        stroke="#C6FF3D"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M21.5 21.6L24 22.3L22.9 24.6"
        stroke="#C6FF3D"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function RungtaBadge({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="8"
        fill="#15131D"
        stroke="#7B5CFF"
        strokeWidth="1.5"
      />
      <path
        d="M16 5.5L24.5 9V15.5C24.5 20.5 20.8 24.6 16 26.5C11.2 24.6 7.5 20.5 7.5 15.5V9L16 5.5Z"
        fill="#1E1B2A"
        stroke="#C6FF3D"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 19.5V12.5H16.2C17.8 12.5 18.8 13.4 18.8 14.7C18.8 15.8 18 16.6 16.7 16.8L19.2 19.5M12.5 16.8H16.2"
        stroke="#F4F1EA"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MicrosoftBadge({
  className = "h-5 w-5",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="2" y="2" width="9" height="9" rx="1.5" fill="#FF5C7A" />
      <rect x="13" y="2" width="9" height="9" rx="1.5" fill="#C6FF3D" />
      <rect x="2" y="13" width="9" height="9" rx="1.5" fill="#7B5CFF" />
      <rect x="13" y="13" width="9" height="9" rx="1.5" fill="#F4F1EA" />
    </svg>
  );
}

export function IbmBadge({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="1"
        y="1"
        width="30"
        height="30"
        rx="8"
        fill="#15131D"
        stroke="#7B5CFF"
        strokeWidth="1.5"
      />
      <path
        d="M7 11H25M7 14.5H25M7 18H25M7 21.5H25"
        stroke="#C6FF3D"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
