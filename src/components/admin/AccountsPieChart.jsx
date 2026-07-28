import React from 'react'
import { IndianRupee } from 'lucide-react'
import { PieChart, Pie, Cell } from "recharts"
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart"

export default function AccountsPieChart({ accountSummary, pieChartData, chartConfig, currentMonthName }) {
  return (
    <div className="flex flex-col">
      <h3 className="text-lg font-semibold tracking-tight mb-2">Monthly Overview</h3>
      <Card className="flex-1 flex flex-col">
        <CardHeader className="pb-1 pt-3">
          <CardDescription className="text-xs">{currentMonthName} {new Date().getFullYear()}</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-center flex-1">
          {accountSummary.income === 0 && accountSummary.expense === 0 && accountSummary.balance === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
              <IndianRupee className="h-8 w-8 mb-2 text-muted-foreground/30" />
              <p className="text-xs">No data yet</p>
            </div>
          ) : (
            <ChartContainer config={chartConfig} className="h-[220px] w-full">
              <PieChart>
                <ChartTooltip content={<ChartTooltipContent hideLabel formatter={(value, name) => (
                  <span className="flex items-center gap-2">
                    <span>{name}</span>
                    <span className="font-mono font-bold">₹{value?.toLocaleString()}</span>
                  </span>
                )} />} />
                <Pie
                  data={pieChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={35}
                  outerRadius={65}
                  paddingAngle={3}
                  dataKey="value"
                  nameKey="name"
                  strokeWidth={2}
                  stroke="hsl(var(--background))"
                >
                  {pieChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <ChartLegend content={<ChartLegendContent nameKey="name" />} />
              </PieChart>
            </ChartContainer>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
