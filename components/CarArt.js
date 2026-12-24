"use client";

import { useId } from "react";

const shapes = {
  suv: {
    body:
      "M66 184c0-14 13-24 31-27l42-5c23-44 55-66 98-71h132c45 5 77 27 99 71l70 5c22 3 34 13 34 27v10c0 8-6 14-16 14H82c-10 0-16-6-16-14Z",
    windows: [
      "M260 92 226 152h104V92Z",
      "M348 92v60h78v-56Z",
    ],
    roof: "M238 79h130",
    door: "M332 152v48",
    wheelY: 200,
    wheelR: 38,
    wheelX: [180, 470],
  },
  sedan: {
    body:
      "M54 180c0-14 12-24 30-28l56-6c30-28 60-40 98-42h122c44 2 76 14 102 40l98 8c22 4 32 14 32 28v10c0 8-8 14-20 14H74c-12 0-20-8-20-16Z",
    windows: [
      "M262 116 226 146h104v-30Z",
      "M348 116v30h66c-16-20-38-28-62-30Z",
    ],
    roof: "M262 114h70",
    door: "M332 146v48",
    wheelY: 200,
    wheelR: 34,
    wheelX: [176, 474],
  },
  coupe: {
    body:
      "M58 184c0-14 14-24 34-28l58-6c36-24 72-34 112-36h78c52 4 84 16 112 36l104 6c24 4 36 14 36 28v10c0 8-8 14-20 14H78c-12 0-20-8-20-16Z",
    windows: [
      "M264 124 230 150h100v-26Z",
      "M346 124v26h64c-18-16-38-24-60-26Z",
    ],
    roof: "M264 122h68",
    door: "M332 150v44",
    wheelY: 202,
    wheelR: 34,
    wheelX: [178, 470],
  },
};

export default function CarArt({ variant = "suv", from = "#e7e9ed", to = "#8e939c", className = "" }) {
  const uid = useId().replace(/[:]/g, "");
  const shape = shapes[variant] || shapes.suv;

  return (
    <svg
      viewBox="0 0 640 260"
      className={`car-art ${className}`}
      role="img"
      aria-label="Illustration of a car"
    >
      <defs>
        <linearGradient id={`body-${uid}`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
        <linearGradient id={`glass-${uid}`} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#3c424c" />
          <stop offset="100%" stopColor="#171a20" />
        </linearGradient>
        <linearGradient id={`rim-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f4f5f7" />
          <stop offset="100%" stopColor="#9aa0a9" />
        </linearGradient>
        <radialGradient id={`shadow-${uid}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#08090b" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#08090b" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="326" cy="226" rx="252" ry="20" fill={`url(#shadow-${uid})`} />

      <path d={shape.body} fill={`url(#body-${uid})`} stroke="#1f2126" strokeWidth="2" strokeLinejoin="round" />

      {shape.windows.map((d, index) => (
        <path
          key={index}
          d={d}
          fill={`url(#glass-${uid})`}
          stroke="#111318"
          strokeWidth="2"
          strokeLinejoin="round"
          opacity="0.92"
        />
      ))}

      <path d={shape.roof} stroke="#6f747d" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
      <path d={shape.door} stroke="#4d5158" strokeWidth="2" strokeLinecap="round" opacity="0.55" />

      <rect x="544" y="154" width="30" height="11" rx="5" fill="#f7f8fa" opacity="0.9" />
      <rect x="62" y="156" width="18" height="10" rx="4" fill="#d1453a" opacity="0.85" />

      <rect x="318" y="156" width="20" height="5" rx="2.5" fill="#3f434b" opacity="0.8" />
      <rect x="400" y="156" width="16" height="5" rx="2.5" fill="#3f434b" opacity="0.6" />

      {shape.wheelX.map((x) => (
        <g key={x}>
          <circle cx={x} cy={shape.wheelY} r={shape.wheelR + 3} fill="#0c0d10" />
          <circle cx={x} cy={shape.wheelY} r={shape.wheelR - 4} fill="#15171b" />
          <circle cx={x} cy={shape.wheelY} r={shape.wheelR - 13} fill={`url(#rim-${uid})`} />
          <circle cx={x} cy={shape.wheelY} r="5" fill="#2a2d33" />
          {[0, 72, 144, 216, 288].map((angle) => (
            <rect
              key={angle}
              x={x - 1.6}
              y={shape.wheelY - (shape.wheelR - 12)}
              width="3.2"
              height={shape.wheelR - 20}
              rx="1.6"
              fill="#7d838c"
              transform={`rotate(${angle} ${x} ${shape.wheelY})`}
            />
          ))}
        </g>
      ))}
    </svg>
  );
}
