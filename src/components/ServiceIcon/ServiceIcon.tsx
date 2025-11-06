import React from "react";

// رنگ اصلی آیکون‌ها که در CSS استفاده می‌شود
const PURPLE = "currentColor";

type IconName = "interior-design" | "architecture" | "store" | "consultation";

interface Props extends React.SVGProps<SVGSVGElement> {
  name: IconName;
}

const ServiceIcon: React.FC<Props> = ({ name, ...props }) => {
  const renderIcon = () => {
    switch (name) {
      case "interior-design":
        return (
          <path
            d="M12 20h40v24H12z M12 20l20 12l20-12 M28 44V28"
            stroke={PURPLE}
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );
      case "architecture":
        return (
          <path
            d="M32 12l18 10v20H14V22L32 12z M24 42v-8h16v8 M20 28h24"
            stroke={PURPLE}
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );
      case "store":
        return (
          <path
            d="M16 20h32l-4 20H20l-4-20z M24 16c0-4 4-4 8 0 M40 16c0-4-4-4-8 0 M28 28h8 M32 24v12"
            stroke={PURPLE}
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );
      case "consultation":
      default:
        return (
          <path
            d="M16 24 C 16 20, 48 20, 48 24 L 48 38 C 48 48, 32 52, 32 52 C 32 52, 16 48, 16 38 Z M 22 30 L 42 30 M 22 36 L 42 36 M 26 42 L 38 42"
            stroke={PURPLE}
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );
    }
  };

  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      {renderIcon()}
    </svg>
  );
};

export default ServiceIcon;
