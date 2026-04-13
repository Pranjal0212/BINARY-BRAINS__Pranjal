"use client";

interface CornerBracketsProps {
  color?: string;
  size?: number;
}

export default function CornerBrackets({ color = '#ff0080', size = 20 }: CornerBracketsProps) {
  return (
    <>
      {/* Top Left */}
      <div
        className="absolute top-0 left-0 pointer-events-none"
        style={{
          width: size,
          height: size,
          borderTop: `2px solid ${color}`,
          borderLeft: `2px solid ${color}`,
        }}
      />
      {/* Top Right */}
      <div
        className="absolute top-0 right-0 pointer-events-none"
        style={{
          width: size,
          height: size,
          borderTop: `2px solid ${color}`,
          borderRight: `2px solid ${color}`,
        }}
      />
      {/* Bottom Left */}
      <div
        className="absolute bottom-0 left-0 pointer-events-none"
        style={{
          width: size,
          height: size,
          borderBottom: `2px solid ${color}`,
          borderLeft: `2px solid ${color}`,
        }}
      />
      {/* Bottom Right */}
      <div
        className="absolute bottom-0 right-0 pointer-events-none"
        style={{
          width: size,
          height: size,
          borderBottom: `2px solid ${color}`,
          borderRight: `2px solid ${color}`,
        }}
      />
    </>
  );
}

