import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import { employeeSummary } from "../../constants/ChartConfig";

const EmployeeLineChart = () => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart
        data={employeeSummary}
        margin={{
          top: 20,
          right: 30,
          left: 0,
          bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />

        <XAxis
          dataKey="month"
          tick={{ fill: "#6b7280", fontSize: 12 }}
        />

        <YAxis
          tick={{ fill: "#6b7280", fontSize: 12 }}
        />

        <Tooltip />

        <Line
          type="monotone"
          dataKey="employees"
          stroke="#4F46E5"
          strokeWidth={3}
          dot={{
            r: 5,
            fill: "#4F46E5",
          }}
          activeDot={{
            r: 8,
          }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default EmployeeLineChart;