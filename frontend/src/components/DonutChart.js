import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

export default function DonutChart({ stats }) {

  const data = [
    { name: "Matched", value: stats.matched || 0 },
    { name: "Partial", value: stats.partial || 0 },
    { name: "Duplicate", value: stats.duplicate || 0 },
    { name: "Unmatched", value: stats.unmatched || 0 }
  ];

  const colors = ["#22c55e", "#eab308", "#f97316", "#ef4444"];

  return (
    <div style={{ width: "100%", height: 350 }}>
      <ResponsiveContainer  width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            innerRadius={80}
            outerRadius={120}
            paddingAngle={4}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={colors[index]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
