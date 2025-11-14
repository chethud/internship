"use client";

import React, { useState, useMemo } from "react";
import { Card } from "@/components/atoms/Card/Card";
import { FilterInput } from "@/components/molecules/FilterInput/FilterInput";
import { ChartTypeSelector, ChartType } from "@/components/molecules/ChartTypeSelector/ChartTypeSelector";
import { SalesChart } from "@/components/organisms/SalesChart/SalesChart";
import { getAllSalesData, getFilteredSales, salesData } from "@/lib/data/salesData";
import { formatCurrency, formatNumber } from "@/lib/utils/formatNumber";

export default function DashboardPage() {
  const [chartType, setChartType] = useState<ChartType>("bar");
  const [threshold, setThreshold] = useState<number>(0);

  const filteredData = useMemo(() => {
    if (threshold === 0) {
      return getAllSalesData();
    }
    return getFilteredSales(threshold);
  }, [threshold]);

  const totalSales = useMemo(() => {
    return filteredData.reduce((sum, item) => sum + item.sales, 0);
  }, [filteredData]);

  const yearlyStats = useMemo(() => {
    return salesData.map((yearly) => {
      const yearData = filteredData.filter((item) => item.year === yearly.year);
      const yearTotal = yearData.reduce((sum, item) => sum + item.sales, 0);
      return {
        year: yearly.year,
        total: yearTotal,
        count: yearData.length,
      };
    });
  }, [filteredData]);

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Sales Dashboard
          </h1>
          <p className="text-gray-600">
            Comprehensive sales analytics for 2022, 2023, and 2024
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {yearlyStats.map((stat) => (
            <Card key={stat.year} className="text-center">
              <h3 className="text-sm font-medium text-gray-500 mb-1">
                {stat.year} Total
              </h3>
              <p className="text-2xl font-bold text-gray-900">
                {formatCurrency(stat.total)}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {stat.count} records
              </p>
            </Card>
          ))}
          <Card className="text-center bg-blue-50 border-blue-200">
            <h3 className="text-sm font-medium text-blue-600 mb-1">
              Grand Total
            </h3>
            <p className="text-2xl font-bold text-blue-900">
              {formatCurrency(totalSales)}
            </p>
            <p className="text-xs text-blue-600 mt-1">
              All filtered data
            </p>
          </Card>
        </div>

        {/* Controls */}
        <div className="mb-6 space-y-4">
          <Card>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  Chart Type
                </h3>
                <ChartTypeSelector
                  selectedType={chartType}
                  onTypeChange={setChartType}
                />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  Filters
                </h3>
                <FilterInput
                  threshold={threshold}
                  onThresholdChange={setThreshold}
                />
              </div>
            </div>
          </Card>
        </div>

        {/* Main Chart */}
        <Card title="Sales Visualization">
          <SalesChart data={filteredData} chartType={chartType} />
        </Card>

        {/* Footer Info */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>
            Data source: Mock sales data inspired by Kaggle datasets
          </p>
          <p className="mt-1">
            Showing {filteredData.length} sales records
            {threshold > 0 && ` above ${formatCurrency(threshold)}`}
          </p>
        </div>
      </div>
    </div>
  );
}

