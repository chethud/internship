// Mock sales data for 2022, 2023, 2024
// Data inspired by typical sales datasets from Kaggle

export interface SalesData {
  month: string;
  sales: number;
  year: number;
}

export interface YearlySales {
  year: number;
  data: SalesData[];
  total: number;
}

export const salesData: YearlySales[] = [
  {
    year: 2022,
    total: 2450000,
    data: [
      { month: "Jan", sales: 185000, year: 2022 },
      { month: "Feb", sales: 195000, year: 2022 },
      { month: "Mar", sales: 210000, year: 2022 },
      { month: "Apr", sales: 205000, year: 2022 },
      { month: "May", sales: 220000, year: 2022 },
      { month: "Jun", sales: 235000, year: 2022 },
      { month: "Jul", sales: 240000, year: 2022 },
      { month: "Aug", sales: 225000, year: 2022 },
      { month: "Sep", sales: 215000, year: 2022 },
      { month: "Oct", sales: 230000, year: 2022 },
      { month: "Nov", sales: 250000, year: 2022 },
      { month: "Dec", sales: 280000, year: 2022 },
    ],
  },
  {
    year: 2023,
    total: 2780000,
    data: [
      { month: "Jan", sales: 210000, year: 2023 },
      { month: "Feb", sales: 220000, year: 2023 },
      { month: "Mar", sales: 235000, year: 2023 },
      { month: "Apr", sales: 240000, year: 2023 },
      { month: "May", sales: 250000, year: 2023 },
      { month: "Jun", sales: 265000, year: 2023 },
      { month: "Jul", sales: 270000, year: 2023 },
      { month: "Aug", sales: 255000, year: 2023 },
      { month: "Sep", sales: 245000, year: 2023 },
      { month: "Oct", sales: 260000, year: 2023 },
      { month: "Nov", sales: 280000, year: 2023 },
      { month: "Dec", sales: 310000, year: 2023 },
    ],
  },
  {
    year: 2024,
    total: 3120000,
    data: [
      { month: "Jan", sales: 240000, year: 2024 },
      { month: "Feb", sales: 250000, year: 2024 },
      { month: "Mar", sales: 265000, year: 2024 },
      { month: "Apr", sales: 270000, year: 2024 },
      { month: "May", sales: 280000, year: 2024 },
      { month: "Jun", sales: 295000, year: 2024 },
      { month: "Jul", sales: 300000, year: 2024 },
      { month: "Aug", sales: 285000, year: 2024 },
      { month: "Sep", sales: 275000, year: 2024 },
      { month: "Oct", sales: 290000, year: 2024 },
      { month: "Nov", sales: 310000, year: 2024 },
      { month: "Dec", sales: 340000, year: 2024 },
    ],
  },
];

export const getAllSalesData = (): SalesData[] => {
  return salesData.flatMap((yearly) => yearly.data);
};

export const getSalesByYear = (year: number): SalesData[] => {
  const yearlyData = salesData.find((y) => y.year === year);
  return yearlyData?.data || [];
};

export const getFilteredSales = (threshold: number): SalesData[] => {
  return getAllSalesData().filter((item) => item.sales >= threshold);
};

