interface ComplexityBadgeProps {
  timeComplexity: { best: string; average: string; worst: string };
  spaceComplexity: string;
}

export default function ComplexityBadge({ timeComplexity, spaceComplexity }: ComplexityBadgeProps) {
  return (
    <span className="font-mono text-sm text-slate-500 dark:text-slate-400">
      Time: {timeComplexity.worst} &middot; Space: {spaceComplexity}
    </span>
  );
}
