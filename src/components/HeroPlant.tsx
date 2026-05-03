/**
 * HeroPlant — Large animated Peace Lily SVG for the Home hero section.
 * Closely matches the reference image: big broad leaves, white spathe flower,
 * dark pot. Each leaf sways independently with a gentle breeze animation.
 */

interface HeroPlantProps {
  className?: string;
}

const HeroPlant = ({ className = "" }: HeroPlantProps) => {
  return (
    <svg
      viewBox="0 0 340 380"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Peace lily plant illustration"
      role="img"
    >
      <style>{`
        /* ── Breeze animations ── */
        @keyframes hero-sway-l {
          0%,100% { transform: rotate(0deg); }
          25%      { transform: rotate(-3.5deg); }
          60%      { transform: rotate(1.5deg); }
        }
        @keyframes hero-sway-r {
          0%,100% { transform: rotate(0deg); }
          25%      { transform: rotate(3.5deg); }
          60%      { transform: rotate(-1.5deg); }
        }
        @keyframes hero-sway-sl {
          0%,100% { transform: rotate(0deg); }
          30%      { transform: rotate(-2.5deg); }
          70%      { transform: rotate(1deg); }
        }
        @keyframes hero-sway-sr {
          0%,100% { transform: rotate(0deg); }
          30%      { transform: rotate(2.5deg); }
          70%      { transform: rotate(-1deg); }
        }
        @keyframes hero-flower {
          0%,100% { transform: rotate(0deg); }
          35%      { transform: rotate(-2deg); }
          75%      { transform: rotate(1.5deg); }
        }
        @keyframes hero-float {
          0%,100% { transform: translateY(0px); }
          50%      { transform: translateY(-6px); }
        }

        /* Each leaf anchored at its stem base near pot centre (170, 290) */
        .hl-far-left   { transform-origin: 170px 290px; animation: hero-sway-l  4.2s ease-in-out infinite; }
        .hl-mid-left   { transform-origin: 170px 280px; animation: hero-sway-l  3.6s ease-in-out infinite 0.5s; }
        .hl-near-left  { transform-origin: 170px 275px; animation: hero-sway-sl 3.2s ease-in-out infinite 0.9s; }
        .hl-near-right { transform-origin: 170px 275px; animation: hero-sway-sr 3.4s ease-in-out infinite 0.3s; }
        .hl-mid-right  { transform-origin: 170px 280px; animation: hero-sway-r  3.8s ease-in-out infinite 0.7s; }
        .hl-far-right  { transform-origin: 170px 290px; animation: hero-sway-r  4.0s ease-in-out infinite 0.1s; }
        .hl-top-left   { transform-origin: 170px 265px; animation: hero-sway-sl 3.0s ease-in-out infinite 1.1s; }
        .hl-top-right  { transform-origin: 170px 265px; animation: hero-sway-sr 3.3s ease-in-out infinite 0.4s; }
        .hl-flower     { transform-origin: 170px 255px; animation: hero-flower  3.7s ease-in-out infinite 0.2s; }
        .hl-float      { animation: hero-float 5s ease-in-out infinite; }
      `}</style>

      {/* ── Whole plant floats gently ── */}
      <g className="hl-float">

        {/* ══ POT ══ */}
        {/* Shadow */}
        <ellipse cx="170" cy="368" rx="58" ry="10" fill="rgba(0,0,0,0.10)" />
        {/* Pot body */}
        <path
          d="M118 300 Q112 340 122 358 Q145 372 170 372 Q195 372 218 358 Q228 340 222 300 Z"
          fill="#4a3728"
        />
        {/* Pot highlight */}
        <path
          d="M118 300 Q112 340 122 358 Q135 368 150 370 Q130 355 128 320 Z"
          fill="rgba(255,255,255,0.07)"
        />
        {/* Pot rim */}
        <path
          d="M112 296 Q111 304 118 306 L222 306 Q229 304 228 296 Z"
          fill="#5c4033"
        />
        {/* Rim highlight */}
        <path
          d="M112 296 Q111 300 116 302 L224 302 Q227 300 228 296 Z"
          fill="rgba(255,255,255,0.08)"
        />
        {/* Soil */}
        <ellipse cx="170" cy="300" rx="54" ry="9" fill="#2d1b0e" />
        <ellipse cx="170" cy="298" rx="50" ry="7" fill="#3e2723" />

        {/* ══ STEMS ══ */}
        {/* Far-left stem */}
        <path d="M170 298 Q148 278 108 230" stroke="#2e7d32" strokeWidth="3" strokeLinecap="round" fill="none" />
        {/* Mid-left stem */}
        <path d="M170 295 Q152 268 128 218" stroke="#2e7d32" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        {/* Near-left stem */}
        <path d="M170 292 Q160 268 148 230" stroke="#33691e" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        {/* Centre stem (flower) */}
        <path d="M170 292 Q170 260 170 200" stroke="#2e7d32" strokeWidth="3" strokeLinecap="round" fill="none" />
        {/* Near-right stem */}
        <path d="M170 292 Q180 268 192 230" stroke="#33691e" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        {/* Mid-right stem */}
        <path d="M170 295 Q188 268 212 218" stroke="#2e7d32" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        {/* Far-right stem */}
        <path d="M170 298 Q192 278 232 230" stroke="#2e7d32" strokeWidth="3" strokeLinecap="round" fill="none" />
        {/* Top-left stem */}
        <path d="M170 288 Q162 258 152 210" stroke="#388e3c" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        {/* Top-right stem */}
        <path d="M170 288 Q178 258 188 210" stroke="#388e3c" strokeWidth="2.2" strokeLinecap="round" fill="none" />

        {/* ══ LEAVES ══ */}

        {/* Far-left large leaf */}
        <g className="hl-far-left">
          <path
            d="M170 290 Q120 260 60 195 Q80 185 108 228 Q138 268 170 286 Z"
            fill="#2e7d32"
          />
          <path
            d="M170 290 Q120 260 60 195 Q75 210 108 228 Q138 268 170 286 Z"
            fill="#1b5e20"
            opacity="0.45"
          />
          {/* Midrib */}
          <path d="M170 290 Q118 258 62 197" stroke="#1b5e20" strokeWidth="1" opacity="0.5" fill="none" />
        </g>

        {/* Mid-left leaf */}
        <g className="hl-mid-left">
          <path
            d="M170 285 Q138 248 100 185 Q122 178 148 218 Q162 248 170 280 Z"
            fill="#388e3c"
          />
          <path
            d="M170 285 Q138 248 100 185 Q116 200 148 218 Q162 248 170 280 Z"
            fill="#2e7d32"
            opacity="0.4"
          />
          <path d="M170 285 Q136 246 102 187" stroke="#1b5e20" strokeWidth="1" opacity="0.4" fill="none" />
        </g>

        {/* Near-left leaf */}
        <g className="hl-near-left">
          <path
            d="M170 280 Q152 248 138 195 Q158 192 168 232 Q170 258 170 276 Z"
            fill="#43a047"
          />
          <path
            d="M170 280 Q152 248 138 195 Q152 208 168 232 Q170 258 170 276 Z"
            fill="#2e7d32"
            opacity="0.35"
          />
        </g>

        {/* Near-right leaf */}
        <g className="hl-near-right">
          <path
            d="M170 280 Q188 248 202 195 Q182 192 172 232 Q170 258 170 276 Z"
            fill="#43a047"
          />
          <path
            d="M170 280 Q188 248 202 195 Q188 208 172 232 Q170 258 170 276 Z"
            fill="#2e7d32"
            opacity="0.35"
          />
        </g>

        {/* Mid-right leaf */}
        <g className="hl-mid-right">
          <path
            d="M170 285 Q202 248 240 185 Q218 178 192 218 Q178 248 170 280 Z"
            fill="#388e3c"
          />
          <path
            d="M170 285 Q202 248 240 185 Q224 200 192 218 Q178 248 170 280 Z"
            fill="#2e7d32"
            opacity="0.4"
          />
          <path d="M170 285 Q204 246 238 187" stroke="#1b5e20" strokeWidth="1" opacity="0.4" fill="none" />
        </g>

        {/* Far-right large leaf */}
        <g className="hl-far-right">
          <path
            d="M170 290 Q220 260 280 195 Q260 185 232 228 Q202 268 170 286 Z"
            fill="#2e7d32"
          />
          <path
            d="M170 290 Q220 260 280 195 Q265 210 232 228 Q202 268 170 286 Z"
            fill="#1b5e20"
            opacity="0.45"
          />
          <path d="M170 290 Q222 258 278 197" stroke="#1b5e20" strokeWidth="1" opacity="0.5" fill="none" />
        </g>

        {/* Top-left leaf */}
        <g className="hl-top-left">
          <path
            d="M170 268 Q148 232 142 175 Q162 172 168 215 Q170 244 170 264 Z"
            fill="#4caf50"
          />
          <path
            d="M170 268 Q148 232 142 175 Q158 190 168 215 Q170 244 170 264 Z"
            fill="#2e7d32"
            opacity="0.3"
          />
        </g>

        {/* Top-right leaf */}
        <g className="hl-top-right">
          <path
            d="M170 268 Q192 232 198 175 Q178 172 172 215 Q170 244 170 264 Z"
            fill="#4caf50"
          />
          <path
            d="M170 268 Q192 232 198 175 Q182 190 172 215 Q170 244 170 264 Z"
            fill="#2e7d32"
            opacity="0.3"
          />
        </g>

        {/* ══ FLOWER (Peace Lily) ══ */}
        <g className="hl-flower">
          {/* Spathe — large white petal */}
          <path
            d="M170 255 Q150 215 152 158 Q162 148 170 155 Q178 148 188 158 Q190 215 170 255 Z"
            fill="white"
            opacity="0.96"
          />
          {/* Spathe inner shadow */}
          <path
            d="M170 255 Q150 215 152 158 Q160 170 170 255 Z"
            fill="#e8f5e9"
            opacity="0.5"
          />
          {/* Spathe vein */}
          <path
            d="M170 255 Q168 210 166 162"
            stroke="rgba(200,230,201,0.8)"
            strokeWidth="1.2"
            fill="none"
          />
          {/* Spadix stem */}
          <path d="M170 255 Q170 230 170 185" stroke="#33691e" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          {/* Spadix body */}
          <ellipse cx="170" cy="200" rx="7" ry="20" fill="#f9a825" opacity="0.92" />
          <ellipse cx="170" cy="200" rx="4.5" ry="15" fill="#fdd835" />
          {/* Spadix tip */}
          <ellipse cx="170" cy="185" rx="4" ry="5" fill="#f57f17" opacity="0.8" />

          {/* Second smaller flower bud */}
          <path
            d="M170 258 Q158 235 160 205 Q166 200 170 205 Q174 200 180 205 Q182 235 170 258 Z"
            fill="white"
            opacity="0.75"
          />
          <ellipse cx="170" cy="218" rx="4" ry="10" fill="#fdd835" opacity="0.7" />
        </g>

      </g>{/* end float group */}
    </svg>
  );
};

export default HeroPlant;
