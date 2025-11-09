'use client';

export default function RotatingFlower() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <svg
        className="absolute w-full h-full opacity-30 animate-spin-slow"
        viewBox="0 0 400 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Outer concentric circles */}
        <circle cx="200" cy="200" r="190" stroke="#F4C2A1" strokeWidth="1.5" fill="none" opacity="0.5" />
        <circle cx="200" cy="200" r="170" stroke="#F4C2A1" strokeWidth="1.5" fill="none" opacity="0.5" />
        <circle cx="200" cy="200" r="150" stroke="#F4C2A1" strokeWidth="1.5" fill="none" opacity="0.5" />
        <circle cx="200" cy="200" r="130" stroke="#F4C2A1" strokeWidth="1.5" fill="none" opacity="0.5" />
        
        {/* Large petal shapes (8 main petals) */}
        {[...Array(8)].map((_, i) => {
          const angle = (i * 45) * (Math.PI / 180);
          const outerX = 200 + 180 * Math.cos(angle);
          const outerY = 200 + 180 * Math.sin(angle);
          const midX = 200 + 130 * Math.cos(angle);
          const midY = 200 + 130 * Math.sin(angle);
          const innerX = 200 + 100 * Math.cos(angle);
          const innerY = 200 + 100 * Math.sin(angle);
          return (
            <g key={`petal-${i}`}>
              <line
                x1={outerX}
                y1={outerY}
                x2={midX}
                y2={midY}
                stroke="#F4C2A1"
                strokeWidth="1.5"
                opacity="0.6"
              />
              <line
                x1={midX}
                y1={midY}
                x2={innerX}
                y2={innerY}
                stroke="#F4C2A1"
                strokeWidth="1.5"
                opacity="0.6"
              />
            </g>
          );
        })}
        
        {/* Medium decorative circles */}
        <circle cx="200" cy="200" r="110" stroke="#F4C2A1" strokeWidth="1" fill="none" opacity="0.5" />
        <circle cx="200" cy="200" r="90" stroke="#F4C2A1" strokeWidth="1" fill="none" opacity="0.5" />
        <circle cx="200" cy="200" r="70" stroke="#F4C2A1" strokeWidth="1" fill="none" opacity="0.5" />
        
        {/* Inner decorative lines (16 lines) */}
        {[...Array(16)].map((_, i) => {
          const angle = (i * 22.5) * (Math.PI / 180);
          const x1 = 200 + 110 * Math.cos(angle);
          const y1 = 200 + 110 * Math.sin(angle);
          const x2 = 200 + 80 * Math.cos(angle);
          const y2 = 200 + 80 * Math.sin(angle);
          return (
            <line
              key={`inner-line-${i}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#F4C2A1"
              strokeWidth="0.5"
              opacity="0.4"
            />
          );
        })}
        
        {/* Small inner circles */}
        <circle cx="200" cy="200" r="50" stroke="#F4C2A1" strokeWidth="1" fill="none" opacity="0.6" />
        <circle cx="200" cy="200" r="35" stroke="#F4C2A1" strokeWidth="1" fill="none" opacity="0.6" />
        <circle cx="200" cy="200" r="25" stroke="#F4C2A1" strokeWidth="1" fill="none" opacity="0.6" />
        
        {/* Center circle */}
        <circle cx="200" cy="200" r="15" stroke="#F4C2A1" strokeWidth="1.5" fill="none" opacity="0.7" />
        <circle cx="200" cy="200" r="8" stroke="#F4C2A1" strokeWidth="1" fill="none" opacity="0.8" />
        
        {/* Additional small decorative elements */}
        {[...Array(24)].map((_, i) => {
          const angle = (i * 15) * (Math.PI / 180);
          const x1 = 200 + 60 * Math.cos(angle);
          const y1 = 200 + 60 * Math.sin(angle);
          const x2 = 200 + 50 * Math.cos(angle);
          const y2 = 200 + 50 * Math.sin(angle);
          return (
            <line
              key={`tiny-line-${i}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#F4C2A1"
              strokeWidth="0.3"
              opacity="0.3"
            />
          );
        })}
      </svg>
    </div>
  );
}

