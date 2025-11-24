"use client";

import React, { useState, useEffect } from "react";
import { salesData } from "@/lib/mockData";
import { ChartControls } from "../molecules/ChartControls";
import { FilterInput } from "../molecules/FilterInput";
import { SalesChart } from "../organisms/SalesChart";
import { Card, CardContent, CardHeader, CardTitle } from "../atoms/Card";
import { ArrowUpRight, TrendingUp, Calendar, DollarSign } from "lucide-react";

export const DashboardTemplate: React.FC = () => {
    const [year, setYear] = useState<string>("2024");
    const [chartType, setChartType] = useState<"bar" | "line" | "pie">("bar");
    const [threshold, setThreshold] = useState<number>(0);
    const [data, setData] = useState(salesData["2024"]);
    const [loading, setLoading] = useState(false);

    // Fetch data from API
    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const response = await fetch(`/api/sales?year=${year}`);
                if (!response.ok) {
                    throw new Error("Failed to fetch data");
                }
                const jsonData = await response.json();
                setData(jsonData);
            } catch (error) {
                console.error("Error fetching sales data:", error);
                setData([]);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [year]);

    const totalSales = data.reduce((acc, curr) => acc + curr.sales, 0);
    const averageSales = data.length > 0 ? Math.round(totalSales / data.length) : 0;
    const maxSales = data.length > 0 ? Math.max(...data.map((d) => d.sales)) : 0;

    return (
        <div className="min-h-screen bg-muted/40 p-4 md:p-8 font-sans text-foreground">
            <div className="mx-auto max-w-7xl space-y-8">
                <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between pb-6 border-b border-border">
                    <div>
                        <h1 className="text-4xl font-bold tracking-tight text-foreground">Dashboard</h1>
                        <p className="text-muted-foreground mt-2 text-lg">
                            Sales performance overview for <span className="font-semibold text-primary">{year}</span>.
                        </p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 px-4 py-2 bg-background rounded-full border shadow-sm">
                            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
                            <span className="text-sm font-medium text-muted-foreground">Live Updates</span>
                        </div>
                    </div>
                </header>

                <div className="grid gap-6 md:grid-cols-3">
                    <Card className="glass-panel border-none shadow-lg hover:shadow-xl transition-all duration-300">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
                            <DollarSign className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-foreground">${totalSales.toLocaleString()}</div>
                            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                                <ArrowUpRight className="h-3 w-3 text-green-500" />
                                <span className="text-green-500 font-medium">+20.1%</span> from last year
                            </p>
                        </CardContent>
                    </Card>
                    <Card className="glass-panel border-none shadow-lg hover:shadow-xl transition-all duration-300">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">Avg. Monthly Sales</CardTitle>
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-foreground">${averageSales.toLocaleString()}</div>
                            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                                <ArrowUpRight className="h-3 w-3 text-green-500" />
                                <span className="text-green-500 font-medium">+4%</span> from last month
                            </p>
                        </CardContent>
                    </Card>
                    <Card className="glass-panel border-none shadow-lg hover:shadow-xl transition-all duration-300">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium text-muted-foreground">Best Month</CardTitle>
                            <TrendingUp className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-foreground">${maxSales.toLocaleString()}</div>
                            <p className="text-xs text-muted-foreground mt-1">Peak Performance</p>
                        </CardContent>
                    </Card>
                </div>

                <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between bg-card p-6 rounded-xl border border-border shadow-sm">
                    <ChartControls
                        year={year}
                        onYearChange={setYear}
                        chartType={chartType}
                        onChartTypeChange={setChartType}
                    />
                    <FilterInput value={threshold} onChange={setThreshold} />
                </div>

                <div className="relative">
                    {loading && (
                        <div className="absolute inset-0 z-10 flex items-center justify-center bg-background/50 backdrop-blur-sm rounded-xl transition-all duration-300">
                            <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
                        </div>
                    )}
                    <SalesChart data={data} type={chartType} threshold={threshold} />
                </div>
            </div>
        </div>
    );
};
