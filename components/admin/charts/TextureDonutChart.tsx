"use client";

import { Label, Pie, PieChart } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const chartConfig = {
  products: { label: "Products" },
  Straight: { label: "Straight", color: "var(--chart-1)" },
  Wavy: { label: "Wavy", color: "var(--chart-3)" },
  Curly: { label: "Curly", color: "var(--chart-5)" },
} satisfies ChartConfig;

export default function TextureDonutChart({
  data,
}: {
  data: { texture: string; count: number }[];
}) {
  const total = data.reduce((sum, item) => sum + item.count, 0);
  const chartData = data.map((item) => ({
    texture: item.texture,
    count: item.count,
    fill: `var(--color-${item.texture})`,
  }));

  return (
    <Card className="flex flex-col">
      <CardHeader className="items-center pb-0">
        <CardTitle>Products by texture</CardTitle>
        <CardDescription>What&apos;s in the catalog right now</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <PieChart>
            <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
            <Pie
              data={chartData}
              dataKey="count"
              nameKey="texture"
              innerRadius={65}
              outerRadius={95}
              strokeWidth={4}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-foreground text-3xl font-bold"
                        >
                          {total.toLocaleString()}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 22}
                          className="fill-muted-foreground"
                        >
                          Products
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardContent className="flex flex-wrap justify-center gap-x-4 gap-y-1 pt-0 text-[0.8rem] text-cocoa-muted">
        {data.map((item) => (
          <span key={item.texture} className="flex items-center gap-1.5">
            <span
              className="size-2 rounded-[2px]"
              style={{ backgroundColor: `var(--color-${item.texture})` }}
            />
            {item.texture} ({item.count})
          </span>
        ))}
      </CardContent>
    </Card>
  );
}
