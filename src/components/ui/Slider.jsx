import React from "react";
import { cn } from "../../utils/cn";

export const Slider = ({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  unit = "",
  className,
}) => {
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex justify-between items-center">
        <label className="text-slate-300 font-medium text-sm">{label}</label>
        <span className="text-blue-400 font-mono text-sm bg-blue-500/10 px-2 py-0.5 rounded">
          {value}
          {unit}
        </span>
      </div>
      <div className="relative w-full h-2 bg-slate-700 rounded-full cursor-pointer group">
        <div
          className="absolute h-full bg-blue-500 rounded-full group-hover:bg-blue-400 transition-colors"
          style={{ width: `${percentage}%` }}
        />
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={onChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        <div
          className="absolute h-4 w-4 bg-white rounded-full shadow-lg border-2 border-blue-500 top-1/2 -translate-y-1/2 pointer-events-none transition-transform group-hover:scale-110"
          style={{ left: `calc(${percentage}% - 8px)` }}
        />
      </div>
    </div>
  );
};
