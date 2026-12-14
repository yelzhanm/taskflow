import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

const COLORS = { 'To do': '#94a3b8', 'In progress': '#6366f1', Done: '#10b981' };

/** PRESENTER: donut chart of tasks by status. */
export function StatusPieChart({ todo, inProgress, done }) {
  const data = [
    { name: 'To do', value: todo },
    { name: 'In progress', value: inProgress },
    { name: 'Done', value: done },
  ];
  return (
    <ResponsiveContainer width="100%" height={240}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={2}>
          {data.map((entry) => (
            <Cell key={entry.name} fill={COLORS[entry.name]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}
