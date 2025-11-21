"use client"

import { useState } from "react"
import { 
  Apple, 
  Dumbbell, 
  TrendingUp, 
  Target, 
  Flame, 
  Droplet,
  Award,
  Calendar,
  ChefHat,
  Users,
  MessageCircle,
  Settings,
  Menu,
  X,
  Plus,
  Activity
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("dashboard")

  // Dados simulados
  const caloriesConsumed = 1450
  const caloriesGoal = 2000
  const caloriesProgress = (caloriesConsumed / caloriesGoal) * 100

  const waterConsumed = 6
  const waterGoal = 8
  const waterProgress = (waterConsumed / waterGoal) * 100

  const workoutsToday = 1
  const workoutsGoal = 2

  const stats = [
    {
      title: "Calorias Hoje",
      value: `${caloriesConsumed}/${caloriesGoal}`,
      icon: Flame,
      progress: caloriesProgress,
      color: "from-orange-400 to-red-500"
    },
    {
      title: "Água (copos)",
      value: `${waterConsumed}/${waterGoal}`,
      icon: Droplet,
      progress: waterProgress,
      color: "from-blue-400 to-cyan-500"
    },
    {
      title: "Treinos",
      value: `${workoutsToday}/${workoutsGoal}`,
      icon: Dumbbell,
      progress: (workoutsToday / workoutsGoal) * 100,
      color: "from-purple-400 to-pink-500"
    },
    {
      title: "Sequência",
      value: "7 dias",
      icon: Award,
      progress: 100,
      color: "from-emerald-400 to-teal-500"
    }
  ]

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: Activity },
    { id: "alimentacao", label: "Alimentação", icon: Apple },
    { id: "treinos", label: "Treinos", icon: Dumbbell },
    { id: "receitas", label: "Receitas", icon: ChefHat },
    { id: "metas", label: "Metas", icon: Target },
    { id: "progresso", label: "Progresso", icon: TrendingUp },
    { id: "comunidade", label: "Comunidade", icon: Users },
    { id: "suporte", label: "Suporte", icon: MessageCircle },
    { id: "configuracoes", label: "Configurações", icon: Settings }
  ]

  const recentMeals = [
    { name: "Café da Manhã", calories: 350, time: "08:00" },
    { name: "Lanche", calories: 150, time: "10:30" },
    { name: "Almoço", calories: 650, time: "12:30" },
    { name: "Lanche da Tarde", calories: 300, time: "16:00" }
  ]

  const achievements = [
    { name: "Primeira Semana", description: "Complete 7 dias consecutivos", unlocked: true },
    { name: "Hidratação Master", description: "Beba 8 copos de água por 5 dias", unlocked: true },
    { name: "Guerreiro Fitness", description: "Complete 10 treinos", unlocked: false }
  ]

  return (
    <div className="min-h-screen flex">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 bg-white border-r border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
            <Apple className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">BR Calorias</h1>
            <p className="text-xs text-gray-500">Ai Cal</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = activeSection === item.id
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-emerald-400 to-teal-500 text-white shadow-lg"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            )
          })}
        </nav>

        <div className="mt-6 p-4 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl">
          <p className="text-sm font-semibold text-gray-900 mb-1">🎯 Meta Semanal</p>
          <p className="text-xs text-gray-600 mb-3">5 de 7 dias completos</p>
          <Progress value={71} className="h-2" />
        </div>
      </aside>

      {/* Sidebar Mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-64 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center">
                  <Apple className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">BR Calorias</h1>
                  <p className="text-xs text-gray-500">Ai Cal</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(false)}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <nav className="space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon
                const isActive = activeSection === item.id
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveSection(item.id)
                      setSidebarOpen(false)
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                      isActive
                        ? "bg-gradient-to-r from-emerald-400 to-teal-500 text-white shadow-lg"
                        : "text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </button>
                )
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
          <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </Button>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                  Olá, Usuário! 👋
                </h2>
                <p className="text-sm text-gray-500">
                  {new Date().toLocaleDateString("pt-BR", { 
                    weekday: "long", 
                    year: "numeric", 
                    month: "long", 
                    day: "numeric" 
                  })}
                </p>
              </div>
            </div>
            <Button className="bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-500 hover:to-teal-600 text-white shadow-lg">
              <Plus className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Adicionar</span>
            </Button>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-4 sm:p-6 lg:p-8 space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-medium text-gray-600">
                        {stat.title}
                      </CardTitle>
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                      <Progress value={stat.progress} className="h-2" />
                      <p className="text-xs text-gray-500">{stat.progress.toFixed(0)}% da meta</p>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Refeições Recentes */}
            <Card className="lg:col-span-2 border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl">Refeições de Hoje</CardTitle>
                    <CardDescription>Acompanhe sua alimentação</CardDescription>
                  </div>
                  <Button size="sm" className="bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-500 hover:to-teal-600 text-white">
                    <Plus className="w-4 h-4 mr-1" />
                    Adicionar
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {recentMeals.map((meal, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
                          <Apple className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{meal.name}</p>
                          <p className="text-sm text-gray-500">{meal.time}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900">{meal.calories}</p>
                        <p className="text-xs text-gray-500">calorias</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Conquistas */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <Award className="w-5 h-5 text-yellow-500" />
                  Conquistas
                </CardTitle>
                <CardDescription>Continue assim!</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {achievements.map((achievement, index) => (
                    <div
                      key={index}
                      className={`p-4 rounded-xl border-2 ${
                        achievement.unlocked
                          ? "bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-300"
                          : "bg-gray-50 border-gray-200"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          achievement.unlocked
                            ? "bg-gradient-to-br from-yellow-400 to-orange-500"
                            : "bg-gray-300"
                        }`}>
                          <Award className="w-4 h-4 text-white" />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-sm text-gray-900">
                            {achievement.name}
                          </p>
                          <p className="text-xs text-gray-600 mt-1">
                            {achievement.description}
                          </p>
                          {achievement.unlocked && (
                            <Badge className="mt-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-0">
                              Desbloqueado! 🎉
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <Card className="border-0 shadow-lg bg-gradient-to-br from-emerald-400 to-teal-500 text-white">
            <CardHeader>
              <CardTitle className="text-xl text-white">Ações Rápidas</CardTitle>
              <CardDescription className="text-emerald-50">
                Acesse rapidamente as funcionalidades principais
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { icon: Apple, label: "Registrar Refeição" },
                  { icon: Dumbbell, label: "Adicionar Treino" },
                  { icon: Droplet, label: "Beber Água" },
                  { icon: Calendar, label: "Ver Progresso" }
                ].map((action, index) => {
                  const Icon = action.icon
                  return (
                    <button
                      key={index}
                      className="flex flex-col items-center gap-2 p-4 bg-white/20 hover:bg-white/30 rounded-xl transition-all backdrop-blur-sm"
                    >
                      <Icon className="w-6 h-6" />
                      <span className="text-sm font-medium text-center">{action.label}</span>
                    </button>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
