"use client";

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";

export interface RadarPoint {
  subject: string;
  A: number;
  fullMark: number;
}

export default function TopicRadarChart({ data }: { data: RadarPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RadarChart cx="50%" cy="50%" outerRadius="75%" data={data}>
        <PolarGrid stroke="#E2E8F0" />
        <PolarAngleAxis dataKey="subject" tick={{ fill: "#475569", fontSize: 11 }} />
        <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#CBD5E1" />
        <Radar
          name="Akurasi"
          dataKey="A"
          stroke="#FF6B00"
          fill="#FF6B00"
          fillOpacity={0.25}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}
