import React from "react";
import "./general.css";

export default function Input({
  label,
  type,
  className,
  value,
  setValue,
  icon,
  inputAttributes,
}) {
  const handleInput = (e) => {
    if (typeof setValue === "function") setValue(e.target.value);
  };

  return (
    <div className={`input-wrapper ${className}`.trim()}>
            <div className="input-control">
        {icon ? <span className="input-icon">{icon}</span> : null}
      {label ? <label className="input-label">{label}</label> : null}



        <input
          type={type}
          value={value ?? ""}
          onChange={handleInput}
          {...inputAttributes}
          className={`input ${icon ? "has-icon" : ""} ${
            inputAttributes?.className || ""
          }`.trim()}
        />
      </div>
    </div>
  );
}
