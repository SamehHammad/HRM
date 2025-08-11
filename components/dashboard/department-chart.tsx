"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
  { name: 'HR', value: 0 },
  { name: 'CS Team', value: 0 },
  { name: 'DA Team', value: 0 },
  { name: 'DIRETORIA DE TI', value: 0 },
  { name: 'Production', value: 100 },
  { name: 'Electrical', value: 86 }
]

export function DepartmentChart() {
  return (
    <div className="chart-container">
      <h3 className="text-lg font-semibold mb-4">Department Performance</h3>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="name" 
              angle={-45}
              textAnchor="end"
              height={80}
              fontSize={12}
            />
            <YAxis />
            <Tooltip />
            <Bar 
              dataKey="value" 
              fill="hsl(var(--primary))"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}