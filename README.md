# Sales Dashboard

A modern, responsive sales dashboard built with Next.js 15, TypeScript, Tailwind CSS, and Recharts.

## Features

- **Interactive Charts**: Visualize sales data using Bar, Line, and Pie charts.
- **Data Filtering**: Filter sales data based on a minimum sales threshold.
- **Yearly Comparison**: Switch between sales data for 2024, 2023, and 2022.
- **Responsive Design**: Fully responsive layout that works on desktop and mobile.
- **Atomic Design**: Components are organized using the Atomic Design methodology (Atoms, Molecules, Organisms, Templates).

## Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **Utilities**: clsx, tailwind-merge

## Project Structure

The project follows the Atomic Design principle:

- `src/components/atoms`: Basic building blocks (Button, Input, Card, Select).
- `src/components/molecules`: Combinations of atoms (ChartControls, FilterInput).
- `src/components/organisms`: Complex standalone sections (SalesChart).
- `src/components/templates`: Page layouts (DashboardTemplate).
- `src/lib`: Utility functions and mock data.

## Getting Started

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd sales-dashboard
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Run the development server**:
    ```bash
    npm run dev
    ```

4.  Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.


