/**
 * PlantProgress — A progress bar where the fill grows like a plant vine,
 * and a small animated plant icon sits at the leading edge of the fill.
 */

import { useEffect, useRef } from "react";

interface PlantProgressProps {
  value: number;          // 0–100
  className?: string;
  label?: string;
  showValue?: boolean;
  color?: string;
}

const PlantProgress = ({
  value,
  className = "",
  label,
  showValue = true,
  color = "#4CAF50",
}: PlantProgressProps) => {
  const clampedValue = Math.min(100, Math.max(0, value));

  return (
    <div className={`w-full ${className}`}>
      {/* Label row */}
      {(label || showValue) && (
        <div className="flex items-center justify-between mb-1.5">
          {label && (
            <span className="text-xs font-medium" style={{ color: "#1B5E20" }}>
              {label}
            </span>
          )}
          {showValue && (
            <span className="text-xs font-semibold" style={{ color: "#2E7D32" }}>
              {clampedValue}%
            </span>
          )}
        </div>
      )}

      {/* Track */}
      <div
        className="relative w-full rounded-full overflow-visible"
        style={{
          height: "12px",
          background: "linear-gradient(90deg, #E8F5E9, #C8E6C9)",
          boxShadow: "inset 0 1px 3px rgba(0,0,0,0.08)",
        }}
      >
        {/* Fill — grows like a vine */}
        <div
          className="absolute top-0 left-0 h-full rounded-full transition-all duration-700 ease-out"
          style={{
            width: `${clampedValue}%`,
            background: `linear-gradient(90deg, #81C784, ${color}, #2E7D32)`,
            boxShadow: `0 0 8px rgba(76,175,80,0.4)`,
          }}
        >
          {/* Leaf nodes along the vine */}
          {clampedValue > 15 && (
            <span
              className="absolute top-1/2 -translate-y-1/2"
              style={{ left: "25%", fontSize: "8px", lineHeight: 1 }}
            >
              🌿
            </span>
          )}
          {clampedValue > 50 && (
            <span
              className="absolute top-1/2 -translate-y-1/2"
              style={{ left: "55%", fontSize: "8px", lineHeight: 1 }}
            >
              🌿
            </span>
          )}
        </div>

        {/* Animated plant icon at the tip */}
        {clampedValue > 0 && (
          <div
            className="absolute top-1/2 -translate-y-1/2 transition-all duration-700 ease-out"
            style={{
              left: `calc(${clampedValue}% - 14px)`,
              zIndex: 10,
            }}
          >
            <PlantTip color={color} />
          </div>
        )}
      </div>
    </div>
  );
};

/** Small inline SVG plant tip that sits at the progress bar edge */
const PlantTip = ({ color }: { color: string }) => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 100 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ filter: "drop-shadow(0 1px 3px rgba(0,0,0,0.2))" }}
  >
    <style>{`
      @keyframes tip-sway-l {
        0%,100% { transform: rotate(0deg); }
        40%      { transform: rotate(-5deg); }
        80%      { transform: rotate(3deg); }
      }
      @keyframes tip-sway-r {
        0%,100% { transform: rotate(0deg); }
        40%      { transform: rotate(5deg); }
        80%      { transform: rotate(-3deg); }
      }
      @keyframes tip-flower {
        0%,100% { transform: rotate(0deg); }
        35%      { transform: rotate(-4deg); }
        75%      { transform: rotate(3deg); }
      }
      .tl { transform-origin: 52px 72px; animation: tip-sway-l  3.2s ease-in-out infinite; }
      .tr { transform-origin: 52px 72px; animation: tip-sway-r  3.5s ease-in-out infinite 0.3s; }
      .tc { transform-origin: 52px 60px; animation: tip-sway-l  2.8s ease-in-out infinite 0.6s; }
      .tf { transform-origin: 52px 55px; animation: tip-flower  3.4s ease-in-out infinite 0.2s; }
    `}</style>

    {/* Pot */}
    <path d="M36 78 Q34 96 40 100 Q52 104 64 100 Q70 96 68 78 Z" fill="#5c4033" />
    <path d="M34 76 Q33 79 36 80 L68 80 Q71 79 70 76 Z" fill="#6d4c41" />
    <ellipse cx="52" cy="78" rx="17" ry="3.5" fill="#3e2723" />

    {/* Stems */}
    <line x1="52" y1="78" x2="36" y2="58" stroke="#2e7d32" strokeWidth="2" strokeLinecap="round" />
    <line x1="52" y1="78" x2="52" y2="44" stroke="#2e7d32" strokeWidth="2" strokeLinecap="round" />
    <line x1="52" y1="78" x2="68" y2="58" stroke="#2e7d32" strokeWidth="2" strokeLinecap="round" />

    {/* Left leaf */}
    <g className="tl">
      <path d="M52 72 Q22 56 18 34 Q36 42 52 68 Z" fill="#388e3c" />
      <path d="M52 72 Q22 56 18 34 Q26 50 52 68 Z" fill="#2e7d32" opacity="0.4" />
    </g>

    {/* Right leaf */}
    <g className="tr">
      <path d="M52 72 Q82 56 86 34 Q68 42 52 68 Z" fill="#388e3c" />
      <path d="M52 72 Q82 56 86 34 Q78 50 52 68 Z" fill="#2e7d32" opacity="0.4" />
    </g>

    {/* Top leaf */}
    <g className="tc">
      <path d="M52 60 Q36 38 38 16 Q52 26 52 56 Z" fill="#4caf50" />
      <path d="M52 60 Q68 38 66 16 Q52 26 52 56 Z" fill="#4caf50" />
    </g>

    {/* Flower */}
    <g className="tf">
      <path d="M52 55 Q44 36 46 18 Q52 24 58 18 Q60 36 52 55 Z" fill="white" opacity="0.95" />
      <ellipse cx="52" cy="35" rx="3" ry="7" fill="#f9a825" opacity="0.9" />
      <ellipse cx="52" cy="35" rx="1.8" ry="5" fill="#fdd835" />
    </g>
  </svg>
);

export default PlantProgress;
