/** @format */

import React from "react";

function ProgressBar({ total, completed }) {
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="progress-container">
      <div className="progress-bar" style={{ width: `${percentage}%` }}></div>
      <span>{percentage}% Completed</span>
    </div>
  );
}

export default ProgressBar;
