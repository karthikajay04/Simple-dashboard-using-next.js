"use client";

import React, { useMemo } from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    LineChart,
    Line,
    PieChart,
    Pie,
    Cell,
} from "recharts";
import { SalesData } from "@/lib/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "../atoms/Card";

interface SalesChartProps {
    data: SalesData[];
    type: "bar" | "line" | "pie";
    threshold: number;
}

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899"];

export const SalesChart: React.FC<SalesChartProps> = ({
    data,
    type,
    threshold,
}) => {
    const filteredData = useMemo(() => {
        return data.map((item) => ({
            ...item,
            sales: item.sales >= threshold ? item.sales : 0,
        })).filter(item => item.sales > 0 || threshold === 0);
    }, [data, threshold]);

    const renderChart = () => {
        switch (type) {
            case "line":
                return (
                    <LineChart data={filteredData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                        <XAxis
                            dataKey="month"
                            stroke="hsl(var(--muted-foreground))"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            dy={10}
                        />
                        <YAxis
                            stroke="hsl(var(--muted-foreground))"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => `$${value}`}
                            dx={-10}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: "hsl(var(--popover))",
                                borderRadius: "var(--radius)",
                                border: "1px solid hsl(var(--border))",
                                boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                                color: "hsl(var(--popover-foreground))"
                            }}
                            formatter={(value: number) => [`$${value}`, "Sales"]}
                            cursor={{ stroke: "hsl(var(--muted-foreground))", strokeWidth: 1, strokeDasharray: "4 4" }}
                        />
                        <Legend wrapperStyle={{ paddingTop: "20px" }} />
                        <Line
                            type="monotone"
                            dataKey="sales"
                            stroke="hsl(var(--primary))"
                            strokeWidth={3}
                            dot={{ r: 4, fill: "hsl(var(--primary))", strokeWidth: 2, stroke: "hsl(var(--background))" }}
                            activeDot={{ r: 6, strokeWidth: 0 }}
                            animationDuration={1000}
                        />
                    </LineChart>
                );
            case "pie":
                return (
                    <PieChart>
                        <Pie
                            data={filteredData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={({ name, percent }) => `${name} ${(percent ? percent * 100 : 0).toFixed(0)}%`}
                            outerRadius={130}
                            innerRadius={80}
                            paddingAngle={2}
                            dataKey="sales"
                            animationDuration={1000}
                        >
                            {filteredData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="hsl(var(--background))" strokeWidth={2} />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{
                                backgroundColor: "hsl(var(--popover))",
                                borderRadius: "var(--radius)",
                                border: "1px solid hsl(var(--border))",
                                boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                                color: "hsl(var(--popover-foreground))"
                            }}
                        />
                        <Legend wrapperStyle={{ paddingTop: "20px" }} />
                    </PieChart>
                );
            case "bar":
            default:
                return (
                    <BarChart data={filteredData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                        <XAxis
                            dataKey="month"
                            stroke="hsl(var(--muted-foreground))"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            dy={10}
                        />
                        <YAxis
                            stroke="hsl(var(--muted-foreground))"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => `$${value}`}
                            dx={-10}
                        />
                        <Tooltip
                            cursor={{ fill: "hsl(var(--muted))", opacity: 0.4 }}
                            contentStyle={{
                                backgroundColor: "hsl(var(--popover))",
                                borderRadius: "var(--radius)",
                                border: "1px solid hsl(var(--border))",
                                boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                                color: "hsl(var(--popover-foreground))"
                            }}
                            formatter={(value: number) => [`$${value}`, "Sales"]}
                        />
                        <Legend wrapperStyle={{ paddingTop: "20px" }} />
                        <Bar
                            dataKey="sales"
                            fill="hsl(var(--primary))"
                            radius={[4, 4, 0, 0]}
                            maxBarSize={60}
                            animationDuration={1000}
                        />
                    </BarChart>
                );
        }
    };

    return (
        <Card className="w-full h-[500px] flex flex-col border-none shadow-lg">
            <CardHeader>
                <CardTitle>Monthly Sales Performance</CardTitle>
            </CardHeader>
            <CardContent className="flex-1 min-h-0 p-6">
                <div className="w-full h-full min-h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                        {renderChart()}
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
};
