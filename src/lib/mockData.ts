export type SalesData = {
    month: string;
    sales: number;
};

export type YearlySales = {
    [year: string]: SalesData[];
};

export const salesData: YearlySales = {
    "2024": [
        { month: "Jan", sales: 4000 },
        { month: "Feb", sales: 3000 },
        { month: "Mar", sales: 5000 },
        { month: "Apr", sales: 4500 },
        { month: "May", sales: 6000 },
        { month: "Jun", sales: 5500 },
        { month: "Jul", sales: 7000 },
        { month: "Aug", sales: 6500 },
        { month: "Sep", sales: 8000 },
        { month: "Oct", sales: 7500 },
        { month: "Nov", sales: 9000 },
        { month: "Dec", sales: 8500 },
    ],
    "2023": [
        { month: "Jan", sales: 2400 },
        { month: "Feb", sales: 1398 },
        { month: "Mar", sales: 9800 },
        { month: "Apr", sales: 3908 },
        { month: "May", sales: 4800 },
        { month: "Jun", sales: 3800 },
        { month: "Jul", sales: 4300 },
        { month: "Aug", sales: 5300 },
        { month: "Sep", sales: 6300 },
        { month: "Oct", sales: 7300 },
        { month: "Nov", sales: 8300 },
        { month: "Dec", sales: 9300 },
    ],
    "2022": [
        { month: "Jan", sales: 1500 },
        { month: "Feb", sales: 2000 },
        { month: "Mar", sales: 1800 },
        { month: "Apr", sales: 2200 },
        { month: "May", sales: 2500 },
        { month: "Jun", sales: 2300 },
        { month: "Jul", sales: 2800 },
        { month: "Aug", sales: 2600 },
        { month: "Sep", sales: 3000 },
        { month: "Oct", sales: 3200 },
        { month: "Nov", sales: 3500 },
        { month: "Dec", sales: 3800 },
    ],
};
