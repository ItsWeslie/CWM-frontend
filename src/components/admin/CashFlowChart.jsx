import React from "react"
import { Area, AreaChart, CartesianGrid, XAxis, Tooltip, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"

const chartData = [
  { month: "Jan", inward: 18600, outward: 8000 },
  { month: "Feb", inward: 30500, outward: 20000 },
  { month: "Mar", inward: 23700, outward: 12000 },
  { month: "Apr", inward: 7300, outward: 19000 },
  { month: "May", inward: 20900, outward: 13000 },
  { month: "Jun", inward: 21400, outward: 14000 },
]

const chartConfig = {
  inward: {
    label: "Cash Inward",
    color: "#22c55e",
  },
  outward: {
    label: "Cash Outward",
    color: "#ef4444",
  },
}

export function CashFlowChart() {
  return (
    <Card className="flex flex-col h-full border-border/50 shadow-sm">
      <CardHeader>
        <CardTitle>Cash Flow Overview</CardTitle>
        <CardDescription>
          Daily cash inward versus outward this month
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <ChartContainer config={chartConfig} className="w-full h-full min-h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="fillInward" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-inward)" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="var(--color-inward)" stopOpacity={0.1} />
                </linearGradient>
                <linearGradient id="fillOutward" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-outward)" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="var(--color-outward)" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.2} />
              <XAxis
                dataKey="month"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => value.slice(0, 3)}
                className="text-xs text-muted-foreground"
              />
              <Tooltip content={<ChartTooltipContent />} />
              <Area
                type="monotone"
                dataKey="outward"
                stackId="2"
                stroke="var(--color-outward)"
                fill="url(#fillOutward)"
                strokeWidth={2}
              />
              <Area
                type="monotone"
                dataKey="inward"
                stackId="1"
                stroke="var(--color-inward)"
                fill="url(#fillInward)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
