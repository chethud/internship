"use client";

import React from "react";
import {
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { SalesData } from "@/lib/data/salesData";
import { formatCurrency } from "@/lib/utils/formatNumber";

interface LineChartProps {
  data: SalesData[];
  years?: number[];
}

export const LineChart: React.FC<LineChartProps> = ({ data, years = [2022, 2023, 2024] }) => {
  // Organize data by month with values for each year
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  
  const chartData = months.map((month) => {
    const monthData: Record<string, string | number> = { month };
    years.forEach((year) => {
      const yearData = data.find((item) => item.month === month && item.year === year);
      monthData[year.toString()] = yearData?.sales || 0;
    });
    return monthData;
  });

  const colors = ["#3b82f6", "#10b981", "#f59e0b"];

  return (
    <ResponsiveContainer width="100%" height={400}>
      <RechartsLineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip
          formatter={(value: number) => formatCurrency(value)}
        />
        <Legend />
        {years.map((year, index) => (
          <Line
            key={year}
            type="monotone"
            dataKey={year.toString()}
            stroke={colors[index % colors.length]}
            strokeWidth={2}
            name={`${year}`}
          />
        ))}
      </RechartsLineChart>
    </ResponsiveContainer>
  );
};

