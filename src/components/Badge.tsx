import type { JSX } from "react";

import Tooltip from "./Tooltip";
import Paragraph from "./Paragraph";

interface BadgeProps {
  variant?: "blend" | "contrast";
  icon?: JSX.Element;
  label: string;
  size?: "sm" | "md" | "lg";
  tooltip?: string;
}

const Badge = ({
  variant = "blend",
  icon,
  label,
  size = "sm",
  tooltip,
}: BadgeProps) => {
  const variantCN = `badge__variant--${variant}`,
    sizeCN = `badge__size--${size}`,
    classNames = `${variantCN} ${sizeCN}`;

  return (
    <span className={`badge ${classNames} flex-inline flex-ai-c relative`}>
      {icon && <div className="badge__icon grid">{icon}</div>}

      <Paragraph className="badge__text my-0" size={size}>
        {label}
      </Paragraph>

      {tooltip && <Tooltip>{tooltip}</Tooltip>}
    </span>
  );
};

export default Badge;
