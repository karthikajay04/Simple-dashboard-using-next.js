import React from "react";
import { Input } from "../atoms/Input";

interface FilterInputProps {
    value: number;
    onChange: (value: number) => void;
    label?: string;
}

export const FilterInput: React.FC<FilterInputProps> = ({
    value,
    onChange,
    label = "Threshold",
}) => {
    return (
        <div className="flex items-center gap-3 w-full md:w-auto">
            <label className="text-sm font-medium text-muted-foreground whitespace-nowrap">{label}</label>
            <div className="relative w-full md:w-48">
                <span className="absolute left-3 top-2.5 text-muted-foreground text-sm">$</span>
                <Input
                    type="number"
                    value={value}
                    onChange={(e) => onChange(Number(e.target.value))}
                    className="pl-7 bg-background border-input focus:ring-primary transition-all duration-200"
                    placeholder="0"
                />
            </div>
        </div>
    );
};
