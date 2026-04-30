"use client"

import { useState } from "react"
import { Users, Shield, Plus, Search, MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const mockUsers = [
  { id: 1, nom: "RAKOTOARISOA", prenom: "Jean", email: "jean.r@education.mg", role: "Super Admin", status: "Actif", lastLogin: "2025-10-14 08:32" },
  { id: 2, nom: "ANDRIANAIVO", prenom: "Marie", email: "marie.a@education.mg", role: "Admin Regional", status: "Actif", lastLogin: "2025-10-14 07:15" },
  { id: 3, nom: "RAZAFINDRABE", prenom: "Hery", email: "hery.r@education.mg", role: "Operateur de Saisie", status: "Actif", lastLogin: "2025-10-13 16:45" },
  { id: 4, nom: "RASOANAIVO", prenom: "Noro", email: "noro.r@education.mg", role: "Auditeur", status: "Inactif", lastLogin: "2025-09-28 10:20" },
  { id: 5, nom: "RAHARISON", prenom: "Rado", email: "rado.r@education.mg", role: "Admin Regional", status: "Actif", lastLogin: "2025-10-14 09:01" },
  { id: 6, nom: "RAJAONARIVELO", prenom: "Sitraka", email: "sitraka.r@education.mg", role: "Operateur de Saisie", status: "Actif", lastLogin: "2025-10-12 14:30" },
]

function getRoleBadge(role: string) {
  switch (role) {
    case "Super Admin":
      return <Badge className="bg-primary text-primary-foreground">{role}</Badge>
    case "Admin Regional":
      return <Badge className="bg-secondary text-secondary-foreground">{role}</Badge>
    case "Operateur de Saisie":
      return <Badge variant="outline">{role}</Badge>
    case "Auditeur":
      return <Badge variant="outline" className="border-amber-500 text-amber-600">{role}</Badge>
    default:
      return <Badge variant="outline">{role}</Badge>
  }
}

export default function AdminUtilisateursPage() {
  const [search, setSearch] = useState("")

  const filtered = mockUsers.filter(
    (u) =>
      !search ||
      u.nom.toLowerCase().includes(search.toLowerCase()) ||
      u.prenom.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="px-6 py-8 lg:px-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground lg:text-3xl">Gestion des Utilisateurs</h1>
          <p className="mt-1 text-muted-foreground">Gerez les comptes et les roles d{"'"}acces</p>
        </div>
        <Button size="sm">
          <Plus className="mr-2 h-4 w-4" />
          Nouvel Utilisateur
        </Button>
      </div>

      {/* Stats */}
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <Card className="border-border bg-card">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{mockUsers.length}</p>
              <p className="text-xs text-muted-foreground">Utilisateurs totaux</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{mockUsers.filter((u) => u.status === "Actif").length}</p>
              <p className="text-xs text-muted-foreground">Comptes actifs</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="flex items-center gap-4 p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{mockUsers.filter((u) => u.role === "Super Admin").length}</p>
              <p className="text-xs text-muted-foreground">Super Admins</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card className="mb-6 border-border bg-card">
        <CardContent className="p-6">
          <div className="flex flex-col gap-2">
            <Label className="text-sm">Rechercher un utilisateur</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Nom, prenom ou email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-background pl-9"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Users List */}
      <Card className="border-border bg-card">
        <CardHeader className="border-b border-border px-6 py-4">
          <CardTitle className="text-base">Liste des Utilisateurs</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm" role="table">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th scope="col" className="px-6 py-3 text-left font-semibold text-foreground">Utilisateur</th>
                  <th scope="col" className="px-6 py-3 text-left font-semibold text-foreground">Email</th>
                  <th scope="col" className="px-6 py-3 text-left font-semibold text-foreground">Role</th>
                  <th scope="col" className="px-6 py-3 text-left font-semibold text-foreground">Statut</th>
                  <th scope="col" className="px-6 py-3 text-left font-semibold text-foreground">Derniere connexion</th>
                  <th scope="col" className="px-6 py-3 text-right font-semibold text-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((user) => (
                  <tr key={user.id} className="border-b border-border last:border-b-0 hover:bg-muted/20">
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-primary/10 text-xs text-primary">
                            {user.prenom[0]}{user.nom[0]}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium text-foreground">{user.prenom} {user.nom}</span>
                      </div>
                    </td>
                    <td className="px-6 py-3 text-muted-foreground">{user.email}</td>
                    <td className="px-6 py-3">{getRoleBadge(user.role)}</td>
                    <td className="px-6 py-3">
                      <Badge variant={user.status === "Actif" ? "default" : "outline"} className={user.status === "Actif" ? "bg-secondary text-secondary-foreground" : ""}>
                        {user.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-3 text-muted-foreground">{user.lastLogin}</td>
                    <td className="px-6 py-3 text-right">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Actions</span>
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
