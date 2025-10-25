import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const RevenueChart: React.FC = () => {
  const data = [
    { day: 'Mon', revenue: 12.5 },
    { day: 'Tue', revenue: 18.2 },
    { day: 'Wed', revenue: 15.8 },
    { day: 'Thu', revenue: 22.1 },
    { day: 'Fri', revenue: 28.5 },
    { day: 'Sat', revenue: 35.2 },
    { day: 'Sun', revenue: 41.8 },
  ];

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(216, 10%, 15%)" />
          <XAxis dataKey="day" stroke="hsl(0, 0%, 65%)" />
          <YAxis stroke="hsl(0, 0%, 65%)" />
          <Tooltip
            contentStyle={{
              backgroundColor: 'hsl(216, 12%, 8%)',
              border: '1px solid hsl(216, 10%, 15%)',
              borderRadius: '8px',
              color: 'hsl(0, 0%, 97%)',
            }}
          />
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="hsl(73, 100%, 60%)"
            strokeWidth={3}
            dot={{ fill: 'hsl(73, 100%, 60%)', strokeWidth: 2, r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RevenueChart;