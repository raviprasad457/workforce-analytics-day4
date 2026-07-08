import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

import { roleData, COLORS } from "../../constants/ChartConfig";

// 1. Define what props this component is allowed to receive
interface DonutChartProps {
  title?: string;
  value?: string;
  change?: string;
}

// 2. Accept the props in the component function
const DonutChart = ({ title, value, change }: DonutChartProps) => {
  return (
    <div className="chart-container-wrapper">
      {/* Render the props so TypeScript registers them as "used" */}
      {title && <h3 style={{ margin: '0 0 5px 0', fontSize: '16px' }}>{title}</h3>}
      {value && (
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '15px' }}>
          <span style={{ fontSize: '20px', fontWeight: 'bold' }}>{value}</span>
          {change && <span style={{ color: change.startsWith('+') ? 'green' : 'gray', fontSize: '14px' }}>{change}</span>}
        </div>
      )}

      <ResponsiveContainer width="100%" height={350}>
        <PieChart>
          <Pie
            data={roleData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={80} // This makes it a donut instead of a solid pie
            outerRadius={120}
            label
          >
            {roleData.map((_, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DonutChart;