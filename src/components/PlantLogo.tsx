/**
 * PlantLogo — Animated Peace Lily SVG icon.
 * Leaves sway gently as if blown by a breeze using CSS keyframe animations.
 * Each leaf has a unique transform-origin and animation delay for a natural feel.
 */

interface PlantLogoProps {
  size?: number;
  className?: string;
}

const PlantLogo = ({ size = 40, className = "" }: PlantLogoProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="LeafyCare plant logo"
      role="img"
    >
      <style>{`
        /* Gentle sway — each leaf rocks from its stem base */
        @keyframes sway-left {
          0%, 100% { transform: rotate(0deg); }
          30%       { transform: rotate(-4deg); }
          70%       { transform: rotate(2deg); }
        }
        @keyframes sway-right {
          0%, 100% { transform: rotate(0deg); }
          30%       { transform: rotate(4deg); }
          70%       { transform: rotate(-2deg); }
        }
        @keyframes sway-center {
          0%, 100% { transform: rotate(0deg) scaleX(1); }
          40%       { transform: rotate(-2deg) scaleX(0.98); }
          80%       { transform: rotate(2deg) scaleX(1.01); }
        }
        @keyframes sway-flower {
          0%, 100% { transform: rotate(0deg); }
          35%       { transform: rotate(-3deg); }
          75%       { transform: rotate(2.5deg); }
        }

        .leaf-far-left  { transform-origin: 52px 72px; animation: sway-left  3.8s ease-in-out infinite; }
        .leaf-left      { transform-origin: 52px 68px; animation: sway-left  3.2s ease-in-out infinite 0.4s; }
        .leaf-right     { transform-origin: 52px 68px; animation: sway-right 3.5s ease-in-out infinite 0.2s; }
        .leaf-far-right { transform-origin: 52px 72px; animation: sway-right 4.0s ease-in-out infinite 0.6s; }
        .leaf-top-left  { transform-origin: 52px 60px; animation: sway-left  3.0s ease-in-out infinite 0.8s; }
        .leaf-top-right { transform-origin: 52px 60px; animation: sway-right 3.3s ease-in-out infinite 0.1s; }
        .flower-group   { transform-origin: 52px 55px; animation: sway-flower 3.6s ease-in-out infinite 0.3s; }
      `}</style>

      {/* ── Pot ── */}
      <ellipse cx="52" cy="96" rx="18" ry="4" fill="#4a3728" opacity="0.3" />
      <path
        d="M36 78 Q34 96 40 100 Q52 104 64 100 Q70 96 68 78 Z"
        fill="#5c4033"
      />
      <path
        d="M34 76 Q33 79 36 80 L68 80 Q71 79 70 76 Z"
        fill="#6d4c41"
      />
      {/* soil */}
      <ellipse cx="52" cy="78" rx="17" ry="3.5" fill="#3e2723" />

      {/* ── Stems (static base) ── */}
      <line x1="52" y1="78" x2="38" y2="55" stroke="#2e7d32" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="52" y1="78" x2="52" y2="42" stroke="#2e7d32" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="52" y1="78" x2="66" y2="55" stroke="#2e7d32" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="52" y1="78" x2="28" y2="62" stroke="#2e7d32" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="52" y1="78" x2="76" y2="62" stroke="#2e7d32" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="52" y1="78" x2="44" y2="44" stroke="#2e7d32" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="52" y1="78" x2="60" y2="44" stroke="#2e7d32" strokeWidth="1.5" strokeLinecap="round" />

      {/* ── Far-left large leaf ── */}
      <g className="leaf-far-left">
        <path
          d="M52 72 Q18 58 14 38 Q28 42 52 68 Z"
          fill="#388e3c"
        />
        <path
          d="M52 72 Q18 58 14 38 Q20 50 52 68 Z"
          fill="#2e7d32"
          opacity="0.4"
        />
      </g>

      {/* ── Left leaf ── */}
      <g className="leaf-left">
        <path
          d="M52 68 Q28 52 24 30 Q40 38 52 64 Z"
          fill="#43a047"
        />
        <path
          d="M52 68 Q28 52 24 30 Q32 46 52 64 Z"
          fill="#2e7d32"
          opacity="0.35"
        />
      </g>

      {/* ── Right leaf ── */}
      <g className="leaf-right">
        <path
          d="M52 68 Q76 52 80 30 Q64 38 52 64 Z"
          fill="#43a047"
        />
        <path
          d="M52 68 Q76 52 80 30 Q72 46 52 64 Z"
          fill="#2e7d32"
          opacity="0.35"
        />
      </g>

      {/* ── Far-right large leaf ── */}
      <g className="leaf-far-right">
        <path
          d="M52 72 Q86 58 90 38 Q76 42 52 68 Z"
          fill="#388e3c"
        />
        <path
          d="M52 72 Q86 58 90 38 Q84 50 52 68 Z"
          fill="#2e7d32"
          opacity="0.4"
        />
      </g>

      {/* ── Top-left leaf ── */}
      <g className="leaf-top-left">
        <path
          d="M52 60 Q34 40 36 18 Q50 28 52 56 Z"
          fill="#4caf50"
        />
        <path
          d="M52 60 Q34 40 36 18 Q42 36 52 56 Z"
          fill="#2e7d32"
          opacity="0.3"
        />
      </g>

      {/* ── Top-right leaf ── */}
      <g className="leaf-top-right">
        <path
          d="M52 60 Q70 40 68 18 Q54 28 52 56 Z"
          fill="#4caf50"
        />
        <path
          d="M52 60 Q70 40 68 18 Q62 36 52 56 Z"
          fill="#2e7d32"
          opacity="0.3"
        />
      </g>

      {/* ── Flower (Peace Lily) ── */}
      <g className="flower-group">
        {/* spathe (white petal) */}
        <path
          d="M52 55 Q44 38 46 20 Q52 26 58 20 Q60 38 52 55 Z"
          fill="white"
          opacity="0.95"
        />
        <path
          d="M52 55 Q44 38 46 20 Q50 30 52 55 Z"
          fill="#e8f5e9"
          opacity="0.6"
        />
        {/* spadix (yellow center) */}
        <ellipse cx="52" cy="36" rx="3.5" ry="8" fill="#f9a825" opacity="0.9" />
        <ellipse cx="52" cy="36" rx="2" ry="6" fill="#fdd835" />
      </g>
    </svg>
  );
};

export default PlantLogo;
