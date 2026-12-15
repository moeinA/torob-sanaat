// 20x20 Torob-style pixel-art 8-tooth mechanical gear (crispEdges SVG)
const PIXEL_GRID = [
  "........OOOO........",
  "........OHHO........",
  "....O...OHHO...O....",
  "...OHO.OHHHRO.ORO...",
  "..OHHHOHHHRRRORRRO..",
  "...OHHHHHRRRRRRRO...",
  "....OHHHOOOORRRO....",
  "...OHHHO....ORRRO...",
  "OOOHHHO......ORRROOO",
  "OHHHHRO......ORRSSSO",
  "OHHHRRO......ORSSSSO",
  "OOORRRO......OSSSOOO",
  "...ORRRO....OSSSO...",
  "....ORRROOOOSSSO....",
  "...ORRRRRRRSSSSSO...",
  "..ORRRORRRSSSOSSSO..",
  "...ORO.ORSSSO.OSO...",
  "....O...OSSO...O....",
  "........OSSO........",
  "........OOOO........",
] as const;

const PALETTE: Record<string, string> = {
  O: "#6E1220", // Deep maroon pixel outline
  R: "#E6394D", // Torob vibrant coral-red fill
  H: "#FF7B93", // Top-left pixel bevel highlight
  S: "#B81D34", // Bottom-right pixel bevel shade
};

const PIXELS: Array<{ x: number; y: number; fill: string }> = [];
PIXEL_GRID.forEach((row, y) => {
  for (let x = 0; x < row.length; x++) {
    const fill = PALETTE[row[x]];
    if (fill) {
      PIXELS.push({ x, y, fill });
    }
  }
});

export function TorobGearLogo({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {PIXELS.map((p) => (
        <rect key={`${p.x}-${p.y}`} x={p.x} y={p.y} width={1} height={1} fill={p.fill} />
      ))}
    </svg>
  );
}
