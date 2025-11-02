import React, { useEffect, useState } from "react";
import { MAX_VALUE, MIN_VALUE } from "../utils/constants";

const ProgressBar = ({ value = MIN_VALUE, onComplete = () => {} }) => {
  const [percent, setPercent] = useState(value);

  useEffect(() => {
    // Helps us maintain value between 0 and 100% only.
    setPercent(Math.min(MAX_VALUE, Math.max(value, MIN_VALUE)));

    if (value >= MAX_VALUE) {
      onComplete();
    }
  }, [value]);

  return (
    <div className="progress">
      <div
        // style={{ width: `${percent}%` }}
        style={{
          transform: `scaleX(${percent / MAX_VALUE})`,
          transformOrigin: "left",
        }}
        role="progressbar"
        aria-valuemin={MIN_VALUE}
        aria-valuenow={`${percent.toFixed()}%`}
        aria-valuemax={MAX_VALUE}
      >
        <span style={{ color: percent > 45 ? "white" : "black" }}>
          {percent.toFixed()}%
        </span>
      </div>
    </div>
  );
};

export default ProgressBar;
