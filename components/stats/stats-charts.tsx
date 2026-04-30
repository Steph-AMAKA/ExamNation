"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend,
} from "recharts"
import type { ExamStats } from "@/lib/mock-data"

const COLORS = ["hsl(215, 70%, 38%)", "hsl(145, 55%, 38%)", "hsl(38, 90%, 52%)", "hsl(0, 72%, 51%)"]

export function StatsCharts({ stats }: { stats: ExamStats }) {
  const mentionData = [
    { name: "Tres Bien", value: stats.mentionTresBien },
    { name: "Bien", value: stats.mentionBien },
    { name: "Assez Bien", value: stats.mentionAssezBien },
    { name: "Passable", value: stats.mentionPassable },
  ]

  const genderData = [
    { name: "Filles", taux: stats.tauxFilles },
    { name: "Garcons", taux: stats.tauxGarcons },
  ]

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Evolution annuelle */}
      <Card className="border-border bg-card">
        <CardHeader className="border-b border-border px-6 py-4">
          <CardTitle className="text-base font-semibold text-foreground">Evolution du Taux de Reussite</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={stats.evolutionAnnuelle}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 18%, 88%)" />
              <XAxis dataKey="year" fontSize={12} tick={{ fill: "hsl(215, 12%, 50%)" }} />
              <YAxis fontSize={12} tick={{ fill: "hsl(215, 12%, 50%)" }} unit="%" />
              <Tooltip
                contentStyle={{
                  background: "hsl(0, 0%, 100%)",
                  border: "1px solid hsl(214, 18%, 88%)",
                  borderRadius: "8px",
                  fontSize: 13,
                }}
                formatter={(value: number) => [`${value.toFixed(1)}%`, "Taux"]}
              />
              <Line
                type="monotone"
                dataKey="taux"
                stroke="hsl(215, 70%, 38%)"
                strokeWidth={3}
                dot={{ fill: "hsl(215, 70%, 38%)", r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Repartition des mentions */}
      <Card className="border-border bg-card">
        <CardHeader className="border-b border-border px-6 py-4">
          <CardTitle className="text-base font-semibold text-foreground">Repartition des Mentions</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={mentionData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={4}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                fontSize={11}
              >
                {mentionData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "hsl(0, 0%, 100%)",
                  border: "1px solid hsl(214, 18%, 88%)",
                  borderRadius: "8px",
                  fontSize: 13,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Taux par region */}
      <Card className="border-border bg-card lg:col-span-2">
        <CardHeader className="border-b border-border px-6 py-4">
          <CardTitle className="text-base font-semibold text-foreground">Taux de Reussite par Region</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={stats.regionales} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 18%, 88%)" />
              <XAxis type="number" fontSize={12} tick={{ fill: "hsl(215, 12%, 50%)" }} unit="%" />
              <YAxis dataKey="region" type="category" fontSize={11} width={120} tick={{ fill: "hsl(215, 12%, 50%)" }} />
              <Tooltip
                contentStyle={{
                  background: "hsl(0, 0%, 100%)",
                  border: "1px solid hsl(214, 18%, 88%)",
                  borderRadius: "8px",
                  fontSize: 13,
                }}
                formatter={(value: number) => [`${value.toFixed(1)}%`, "Taux"]}
              />
              <Bar dataKey="tauxReussite" fill="hsl(215, 70%, 38%)" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Taux par genre */}
      <Card className="border-border bg-card">
        <CardHeader className="border-b border-border px-6 py-4">
          <CardTitle className="text-base font-semibold text-foreground">Taux de Reussite par Sexe</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={genderData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 18%, 88%)" />
              <XAxis dataKey="name" fontSize={12} tick={{ fill: "hsl(215, 12%, 50%)" }} />
              <YAxis fontSize={12} tick={{ fill: "hsl(215, 12%, 50%)" }} unit="%" />
              <Tooltip
                contentStyle={{
                  background: "hsl(0, 0%, 100%)",
                  border: "1px solid hsl(214, 18%, 88%)",
                  borderRadius: "8px",
                  fontSize: 13,
                }}
                formatter={(value: number) => [`${value.toFixed(1)}%`, "Taux"]}
              />
              <Bar dataKey="taux" radius={[4, 4, 0, 0]}>
                <Cell fill="hsl(215, 70%, 38%)" />
                <Cell fill="hsl(145, 55%, 38%)" />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Matieres faibles */}
      <Card className="border-border bg-card">
        <CardHeader className="border-b border-border px-6 py-4">
          <CardTitle className="text-base font-semibold text-foreground">Matieres les plus Faibles</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="flex flex-col gap-4">
            {stats.matieresFaibles
              .sort((a, b) => a.moyenne - b.moyenne)
              .map((m) => (
                <div key={m.matiere} className="flex items-center gap-4">
                  <span className="w-32 flex-shrink-0 text-sm font-medium text-foreground">{m.matiere}</span>
                  <div className="flex-1">
                    <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-destructive transition-all"
                        style={{ width: `${(m.moyenne / 20) * 100}%` }}
                      />
                    </div>
                  </div>
                  <span className="w-16 text-right text-sm font-semibold text-foreground">
                    {m.moyenne.toFixed(1)}/20
                  </span>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
