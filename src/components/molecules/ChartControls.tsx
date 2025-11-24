import React from "react";
import { Button } from "../atoms/Button";
import { Select } from "../atoms/Select";
import { BarChart3, LineChart, PieChart } from "lucide-react";

interface ChartControlsProps {
    year: string;
    onYearChange: (year: string) => void;
    chartType: "bar" | "line" | "pie";
    onChartTypeChange: (type: "bar" | "line" | "pie") => void;
}

export const ChartControls: React.FC<ChartControlsProps> = ({
    year,
    onYearChange,
    chartType,
    onChartTypeChange,
}) => {
    return (
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 w-full md:w-auto">
            <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-muted-foreground">Year</span>
                <Select
                    value={year}
                    onChange={(e) => onYearChange(e.target.value)}
                    options={[
                        { label: "2024", value: "2024" },
                        { label: "2023", value: "2023" },
                        { label: "2022", value: "2022" },
                    ]}
                    className="w-32 bg-background border-input focus:ring-primary"
                />
            </div>
            <div className="flex items-center gap-1 bg-muted p-1 rounded-lg">
                <Button
                    variant={chartType === "bar" ? "primary" : "ghost"}
                    size="sm"
                    onClick={() => onChartTypeChange("bar")}
                    title="Bar Chart"
                    className={chartType === "bar" ? "shadow-sm" : ""}
                >
                    <BarChart3 className="w-4 h-4" />
                </Button>
                <Button
                    variant={chartType === "line" ? "primary" : "ghost"}
                    size="sm"
                    onClick={() => onChartTypeChange("line")}
                    title="Line Chart"
                    className={chartType === "line" ? "shadow-sm" : ""}
                >
                    <LineChart className="w-4 h-4" />
                </Button>
                <Button
                    variant={chartType === "pie" ? "primary" : "ghost"}
                    size="sm"
                    onClick={() => onChartTypeChange("pie")}
                    title="Pie Chart"
                    className={chartType === "pie" ? "shadow-sm" : ""}
                >
                    <PieChart className="w-4 h-4" />
                </Button>
            </div>
        </div>
    );
};
