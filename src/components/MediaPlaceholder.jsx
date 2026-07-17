import React from "react";

export function MediaPlaceholder({ label, className = "" }) {
  return (
    <div className={`media-placeholder ${className}`}>
      <span>{label}</span>
    </div>
  );
}
