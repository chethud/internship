"use client";

import React from "react";
import {
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { SalesData } from "@/lib/data/salesData";
import { formatCurrency } from "@/lib/utils/formatNumber";

interface PieChartProps {
  data: SalesData[];
}

export const PieChart: React.FC<PieChartProps> = ({ data }) => {
  // Calculate total sales by year
  const yearlyTotals = data.reduce((acc, item) => {
    if (!acc[item.year]) {
      acc[item.year] = 0;
    }
    acc[item.year] += item.sales;
    return acc;
  }, {} as Record<number, number>);

  const chartData = Object.entries(yearlyTotals).map(([year, sales]) => ({
    name: year,
    value: sales,
  }));

  const COLORS = ["#3b82f6", "#10b981", "#f59e0b"];

  return (
    <ResponsiveContainer width="100%" height={400}>
      <RechartsPieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
          outerRadius={120}
          fill="#8884d8"
          dataKey="value"
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip
          formatter={(value: number) => formatCurrency(value)}
        />
        <Legend />
      </RechartsPieChart>
    </ResponsiveContainer>
  );
};

