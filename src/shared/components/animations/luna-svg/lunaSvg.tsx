import { cn } from "@/shared/lib/utils";
import "./style.css";

export default function LunaSvg({
  className,
  animated = true,
}: {
  className?: string;
  animated?: boolean;
}) {
  const points = [
    "1,1 1,30 20,30 20,20 10,20 10,10 10,1 1,1",
    "25,1 25,30 45,30 45,1 38,1 38,25 32,25 32,1",
    "50,1 50,30 60,30 50,1",
    "68,30 68,1 58,1 68,30",
    "78,1 73,30 78,30 81,20 84,20 89,30 94,30 86,1",
  ];

  return (
    <svg
      viewBox="0 0 100 33"
      fill="none"
      aria-hidden="true"
      className={cn("h-8 w-auto text-foreground", className)}
    >
      {points.map((value) => (
        <polygon
          key={value}
          points={value}
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray={animated ? "10 3" : undefined}
          className={animated ? "luna-polygon" : undefined}
        />
      ))}
    </svg>
  );
}
