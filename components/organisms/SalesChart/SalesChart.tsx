"use client";

import React from "react";
import dynamic from "next/dynamic";
import { ChartType } from "@/components/molecules/ChartTypeSelector/ChartTypeSelector";
import { SalesData } from "@/lib/data/salesData";

// Dynamically import charts with SSR disabled to prevent hydration errors
const BarChart = dynamic(
  () => import("@/components/organisms/BarChart/BarChart").then((mod) => ({ default: mod.BarChart })),
  { 
    ssr: false,
    loading: () => <div className="w-full h-[400px] flex items-center justify-center text-gray-500">Loading chart...</div>
  }
);

const LineChart = dynamic(
  () => import("@/components/organisms/LineChart/LineChart").then((mod) => ({ default: mod.LineChart })),
  { 
    ssr: false,
    loading: () => <div className="w-full h-[400px] flex items-center justify-center text-gray-500">Loading chart...</div>
  }
);

const PieChart = dynamic(
  () => import("@/components/organisms/PieChart/PieChart").then((mod) => ({ default: mod.PieChart })),
  { 
    ssr: false,
    loading: () => <div className="w-full h-[400px] flex items-center justify-center text-gray-500">Loading chart...</div>
  }
);

interface SalesChartProps {
  data: SalesData[];
  chartType: ChartType;
  years?: number[];
}

export const SalesChart: React.FC<SalesChartProps> = ({
  data,
  chartType,
  years = [2022, 2023, 2024],
}) => {
  const renderChart = () => {
    switch (chartType) {
      case "bar":
        return <BarChart data={data} years={years} />;
      case "line":
        return <LineChart data={data} years={years} />;
      case "pie":
        return <PieChart data={data} />;
      default:
        return <BarChart data={data} years={years} />;
    }
  };

  return <div className="w-full h-full">{renderChart()}</div>;
};

