"use client";

import { Bar, BarChart, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type W = { key: string; component: string; weight: number; perTerm: string; planned: string };

const colour: Record<string, string> = { WW: "#0d9488", PT: "#6d28d9", EX: "#c2410c" };

// One bar per component (one measure across three items), direct-labelled; the table beside it is the text view.
export function WeightsChart({ data }: { data: readonly W[] }) {
  return (
    <figure aria-label="Component weights for Grade 5 Science under DO 015, s. 2026">
      <div className="h-44 w-full" aria-hidden>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={[...data]} layout="vertical" margin={{ top: 4, right: 56, bottom: 4, left: 8 }} barCategoryGap={10}>
            <XAxis type="number" domain={[0, 70]} hide />
            <YAxis type="category" dataKey="key" width={36} tickLine={false} axisLine={false} tick={{ fill: "#1f1a2e", fontWeight: 700, fontSize: 14 }} />
            <Tooltip
              cursor={{ fill: "#efedff" }}
              formatter={(v) => [`${v}%`, "Weight"]}
              labelFormatter={(k) => data.find((d) => d.key === k)?.component ?? String(k)}
              contentStyle={{ borderRadius: 12, borderColor: "#ebe6f5" }}
            />
            <Bar dataKey="weight" radius={[0, 4, 4, 0]} isAnimationActive={false}
              shape={(props: { x?: number; y?: number; width?: number; height?: number; payload?: W }) => {
                const { x = 0, y = 0, width = 0, height = 0, payload } = props;
                return <rect x={x} y={y} width={width} height={height} rx={4} fill={colour[payload?.key ?? "WW"]} />;
              }}
            >
              <LabelList dataKey="weight" position="right" formatter={(v) => `${v}%`} style={{ fill: "#1f1a2e", fontWeight: 700 }} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <figcaption className="sr-only">WW 20 percent, PT 50 percent, EX 30 percent.</figcaption>
    </figure>
  );
}
