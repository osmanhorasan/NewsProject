import React from "react";
import { KTIcon } from "../../../helpers";

type Props = {
  className: string;
  color: string;
  svgIcon: string;
  iconColor: string;
  title: string | number;
  titleColor?: string;
  description: string;
  descriptionColor?: string;
  iconBgColor?: string;
};

const StatisticsWidget5: React.FC<Props> = ({
  className,
  color,
  svgIcon,
  iconColor,
  title,
  titleColor,
  description,
  descriptionColor,
  iconBgColor,
}) => {
  return (
    <div
      className={`card hoverable ${className}`}
      style={{ backgroundColor: color }}
    >
      <div className="card-body py-4 px-5 d-flex justify-content-between align-items-center">
        <div>
          <div className={`fw-semibold fs-5  text-${descriptionColor}`}>
            {description}
          </div>
          <div className={`text-${titleColor} fw-bold fs-1 mt-1`}>{title}</div>
        </div>

        <div
          className="px-3 py-2 rounded-3 d-flex justify-content-center align-items-center"
          style={{ backgroundColor: iconBgColor }}
        >
          <KTIcon
            iconName={svgIcon}
            className={`text-${iconColor} fs-3x ms-n1`}
          />
        </div>
      </div>
    </div>
  );
};

export { StatisticsWidget5 };
