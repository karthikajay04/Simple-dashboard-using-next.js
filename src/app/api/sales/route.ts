import { NextResponse } from "next/server";
import { salesData } from "@/lib/mockData";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const year = searchParams.get("year");

    // Simulate network delay for realistic API behavior
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (year && salesData[year]) {
        return NextResponse.json(salesData[year]);
    }

    // If no year specified or invalid, return 400 or default
    if (!year) {
        return NextResponse.json({ error: "Year parameter is required" }, { status: 400 });
    }

    return NextResponse.json({ error: "Data not found for the specified year" }, { status: 404 });
}
