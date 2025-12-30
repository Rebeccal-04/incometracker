import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import CustomTooltip from './CustomTooltip'; // Assuming you have this component
import CustomLegend from '../Cards/CustomLegend'; // Assuming you have this component

const CustomPieChart = ({ data, label, totalAmount, showTextAnchor }) => {
  const colors = ["#875CF5","#FA2C37","#FF6900"]; // Define your three colors

  return (
    <ResponsiveContainer width="100%" height={380}>
      <PieChart>
        <Pie
          data={data}
          dataKey="amount"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={130}
          innerRadius={100}
          labelLine={false}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
          ))}
        </Pie>
        <Tooltip content={CustomTooltip } />
        <Legend content={CustomLegend } />

        {showTextAnchor && (
          <>
          <text
            x="50%"
            y="50%"
            dy={-25}
            textAnchor="middle"
            fill="#666"
            fontSize="14px"
            fontWeight="semi-bold"
          >
            {label}
            </text>
            <text
              x="50%"
              y="50%"
              dy={8}
              textAnchor="middle"
              fil="#333"
              fontSize="2px"
              fontWeight="semi-bold"
              >
            {totalAmount}
          </text>
          </>
        )}
      </PieChart>
    </ResponsiveContainer>
  );
};

export default CustomPieChart;