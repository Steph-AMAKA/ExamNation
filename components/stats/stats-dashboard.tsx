"use client"

import { useState, useMemo } from "react"
import { Users, CheckCircle, TrendingUp, Award, FileText, FileSpreadsheet, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { getExamStats, type ExamType } from "@/lib/mock-data"
import { StatsCharts } from "@/components/stats/stats-charts"

export function StatsDashboard() {
  const [examType, setExamType] = useState<ExamType>("BAC")
  const [session, setSession] = useState("2025")

  const stats = useMemo(() => getExamStats(examType, parseInt(session)), [examType, session])

  return (
    <section className="bg-background px-4 py-12 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Filters */}
        <div className="mb-8 flex flex-wrap items-end gap-4">
          <div className="flex flex-col gap-2">
            <Label className="text-sm font-medium text-foreground">Type d{"'"}examen</Label>
            <Select value={examType} onValueChange={(v) => setExamType(v as ExamType)}>
              <SelectTrigger className="w-48 bg-card">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="BAC">Baccalaureat (BAC)</SelectItem>
                <SelectItem value="BEPC">BEPC</SelectItem>
                <SelectItem value="CEPE">CEPE</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-2">
            <Label className="text-sm font-medium text-foreground">Session</Label>
            <Select value={session} onValueChange={setSession}>
              <SelectTrigger className="w-36 bg-card">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2025">2025</SelectItem>
                <SelectItem value="2024">2024</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-end gap-2 ml-auto">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => alert("Export PDF en cours de telechargement...")}
              className="flex items-center gap-2"
            >
              <FileText className="h-4 w-4" />
              PDF
            </Button>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => alert("Export Excel en cours de telechargement...")}
              className="flex items-center gap-2"
            >
              <FileSpreadsheet className="h-4 w-4" />
              Excel
            </Button>
            <Button 
              size="sm"
              className="bg-primary hover:bg-primary/90 flex items-center gap-2"
              onClick={() => alert("Telechargement du rapport complet...")}
            >
              <Download className="h-4 w-4" />
              Rapport Complet
            </Button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KPICard
            icon={Users}
            label="Total Candidats"
            value={stats.totalCandidats.toLocaleString("fr-FR")}
            sub={`${examType} - Session ${session}`}
            color="text-primary"
          />
          <KPICard
            icon={CheckCircle}
            label="Total Admis"
            value={stats.totalAdmis.toLocaleString("fr-FR")}
            sub={`sur ${stats.totalCandidats.toLocaleString("fr-FR")} candidats`}
            color="text-secondary"
          />
          <KPICard
            icon={TrendingUp}
            label="Taux de Reussite"
            value={`${stats.tauxReussite}%`}
            sub={`Filles: ${stats.tauxFilles}% | Garcons: ${stats.tauxGarcons}%`}
            color="text-accent"
          />
          <KPICard
            icon={Award}
            label="Mentions"
            value={`${stats.mentionTresBien + stats.mentionBien}`}
            sub={`Tres Bien: ${stats.mentionTresBien} | Bien: ${stats.mentionBien}`}
            color="text-primary"
          />
        </div>

        {/* Charts */}
        <StatsCharts stats={stats} />
      </div>
    </section>
  )
}

function KPICard({
  icon: Icon,
  label,
  value,
  sub,
  color,
}: {
  icon: React.ElementType
  label: string
  value: string
  sub: string
  color: string
}) {
  return (
    <Card className="border-border bg-card">
      <CardContent className="flex items-start gap-4 p-6">
        <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-muted ${color}`}>
          <Icon className="h-6 w-6" />
        </div>
        <div className="flex flex-col gap-1">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</p>
          <p className="text-2xl font-bold text-foreground">{value}</p>
          <p className="text-xs text-muted-foreground">{sub}</p>
        </div>
      </CardContent>
    </Card>
  )
}
