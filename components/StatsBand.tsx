import { Reveal } from "@/components/Reveal";

interface Stat {
  value: string;
  label: string;
}

const stats: Stat[] = [
  { value: "14", label: "Years in the Seattle market" },
  { value: "612", label: "Properties closed" },
  { value: "11 days", label: "Average days to offer" },
  { value: "4.9/5", label: "Average client rating" },
];

export function StatsBand() {
  return (
    <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
      {stats.map((stat, index) => (
        <Reveal key={stat.label} delay={index * 0.08}>
          <p className="text-4xl font-extrabold text-clay sm:text-5xl">{stat.value}</p>
          <p className="mt-2 text-sm text-tan">{stat.label}</p>
        </Reveal>
      ))}
    </div>
  );
}
