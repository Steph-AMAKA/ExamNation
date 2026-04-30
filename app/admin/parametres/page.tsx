"use client"

import { useState } from "react"
import { Save, Globe, Bell, Database, Mail, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"

export default function AdminParametresPage() {
  const [saved, setSaved] = useState(false)

  function handleSave() {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="px-6 py-8 lg:px-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground lg:text-3xl">Parametres</h1>
          <p className="mt-1 text-muted-foreground">Configuration generale de la plateforme</p>
        </div>
        <Button onClick={handleSave} disabled={saved}>
          <Save className="mr-2 h-4 w-4" />
          {saved ? "Enregistre" : "Enregistrer"}
        </Button>
      </div>

      <div className="flex flex-col gap-6">
        {/* General */}
        <Card className="border-border bg-card">
          <CardHeader className="border-b border-border px-6 py-4">
            <div className="flex items-center gap-3">
              <Globe className="h-5 w-5 text-primary" />
              <CardTitle className="text-base">Parametres Generaux</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-6 p-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label>Nom de la plateforme</Label>
                <Input defaultValue="ExamNation" className="bg-background" />
              </div>
              <div className="flex flex-col gap-2">
                <Label>Langue par defaut</Label>
                <Select defaultValue="fr">
                  <SelectTrigger className="bg-background">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fr">Francais</SelectItem>
                    <SelectItem value="mg">Malagasy</SelectItem>
                    <SelectItem value="en">Anglais</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label>Session active</Label>
                <Select defaultValue="2025">
                  <SelectTrigger className="bg-background">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2025">2025</SelectItem>
                    <SelectItem value="2024">2024</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label>Fuseau horaire</Label>
                <Input defaultValue="Indian/Antananarivo (UTC+3)" className="bg-background" readOnly />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className="border-border bg-card">
          <CardHeader className="border-b border-border px-6 py-4">
            <div className="flex items-center gap-3">
              <Bell className="h-5 w-5 text-primary" />
              <CardTitle className="text-base">Notifications</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-5 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">Notifications par email</p>
                <p className="text-xs text-muted-foreground">Recevoir des alertes par email en cas d{"'"}evenements importants</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">Notifications SMS</p>
                <p className="text-xs text-muted-foreground">Alertes critiques de securite par SMS</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">Rapport quotidien</p>
                <p className="text-xs text-muted-foreground">Resume quotidien des activites de la plateforme</p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        {/* Email */}
        <Card className="border-border bg-card">
          <CardHeader className="border-b border-border px-6 py-4">
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-primary" />
              <CardTitle className="text-base">Configuration Email</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 p-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label>Serveur SMTP</Label>
                <Input defaultValue="smtp.education.mg" className="bg-background" />
              </div>
              <div className="flex flex-col gap-2">
                <Label>Port</Label>
                <Input defaultValue="587" className="bg-background" />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label>Email expediteur</Label>
                <Input defaultValue="noreply@examnation.mg" className="bg-background" />
              </div>
              <div className="flex flex-col gap-2">
                <Label>Nom expediteur</Label>
                <Input defaultValue="ExamNation - Plateforme Nationale" className="bg-background" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Database */}
        <Card className="border-border bg-card">
          <CardHeader className="border-b border-border px-6 py-4">
            <div className="flex items-center gap-3">
              <Database className="h-5 w-5 text-primary" />
              <CardTitle className="text-base">Base de Donnees</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-5 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">Sauvegarde automatique</p>
                <p className="text-xs text-muted-foreground">Sauvegarde quotidienne automatique a 01h00</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">Retention des logs</p>
                <p className="text-xs text-muted-foreground">Duree de conservation des journaux d{"'"}audit</p>
              </div>
              <Select defaultValue="365">
                <SelectTrigger className="w-40 bg-background">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="90">90 jours</SelectItem>
                  <SelectItem value="180">180 jours</SelectItem>
                  <SelectItem value="365">1 an</SelectItem>
                  <SelectItem value="730">2 ans</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Security */}
        <Card className="border-border bg-card">
          <CardHeader className="border-b border-border px-6 py-4">
            <div className="flex items-center gap-3">
              <Shield className="h-5 w-5 text-primary" />
              <CardTitle className="text-base">Securite</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="flex flex-col gap-5 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">Authentification a deux facteurs obligatoire</p>
                <p className="text-xs text-muted-foreground">Forcer le 2FA pour tous les administrateurs</p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">Expiration de session</p>
                <p className="text-xs text-muted-foreground">Duree avant deconnexion automatique</p>
              </div>
              <Select defaultValue="30">
                <SelectTrigger className="w-40 bg-background">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="15">15 minutes</SelectItem>
                  <SelectItem value="30">30 minutes</SelectItem>
                  <SelectItem value="60">1 heure</SelectItem>
                  <SelectItem value="120">2 heures</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">Bloquer apres 5 tentatives echouees</p>
                <p className="text-xs text-muted-foreground">Protection contre les attaques par force brute</p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
