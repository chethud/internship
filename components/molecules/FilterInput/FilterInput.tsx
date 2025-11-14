"use client";

import React from "react";
import { Input } from "@/components/atoms/Input/Input";
import { formatCurrency } from "@/lib/utils/formatNumber";

interface FilterInputProps {
  threshold: number;
  onThresholdChange: (threshold: number) => void;
}

export const FilterInput: React.FC<FilterInputProps> = ({
  threshold,
  onThresholdChange,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value) || 0;
    onThresholdChange(value);
  };

  return (
    <div className="w-full max-w-md">
      <Input
        type="number"
        label="Sales Threshold Filter"
        placeholder="Enter minimum sales amount"
        value={threshold}
        onChange={handleChange}
        className="w-full"
      />
      <p className="mt-2 text-sm text-gray-600">
        Showing sales above: {formatCurrency(threshold)}
      </p>
    </div>
  );
};

