import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { LogOut, Plus, Flame, Activity } from "lucide-react";
import { ActivityChart } from "@/components/ActivityChart";
import { addFoodLog } from "@/app/actions/food";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FoodLogItem } from "@/components/FoodLogItem";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    redirect("/login");
  }

  const userId = session.user.id;

  // Get date for 7 days ago
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  sevenDaysAgo.setHours(0, 0, 0, 0);

  const [profile, plan, allFoodLogs] = await Promise.all([
    prisma.userProfile.findUnique({ where: { userId } }),
    prisma.nutritionPlan.findUnique({ where: { userId } }),
    prisma.foodLog.findMany({
      where: {
        userId,
        loggedAt: { gte: sevenDaysAgo },
      },
      orderBy: { loggedAt: "desc" },
    }),
  ]);

  if (!profile || !plan) {
    redirect("/onboarding");
  }

  // Filter logs specifically for today for the stats cards
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const todayLogs = allFoodLogs.filter((log: any) => new Date(log.loggedAt) >= today);

  // Calculate totals for today
  const totalCalories = todayLogs.reduce((acc: number, log: any) => acc + log.calories, 0);
  const totalProtein = todayLogs.reduce((acc: number, log: any) => acc + log.protein, 0);
  const totalCarbs = todayLogs.reduce((acc: number, log: any) => acc + log.carbs, 0);
  const totalFats = todayLogs.reduce((acc: number, log: any) => acc + log.fats, 0);

  // Prepare chart data for last 7 days
  const chartData = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    const dayLabel = date.toLocaleDateString('en-US', { weekday: 'short' });
    
    const dayLogs = allFoodLogs.filter((log: any) => new Date(log.loggedAt).toISOString().split('T')[0] === dateStr);
    
    const dayCalories = dayLogs.reduce((acc: number, log: any) => acc + log.calories, 0);
    const dayProtein = dayLogs.reduce((acc: number, log: any) => acc + log.protein, 0);
    const dayCarbs = dayLogs.reduce((acc: number, log: any) => acc + log.carbs, 0);
    const dayFats = dayLogs.reduce((acc: number, log: any) => acc + log.fats, 0);
      
    chartData.push({
      name: dayLabel,
      calories: dayCalories,
      protein: dayProtein,
      carbs: dayCarbs,
      fats: dayFats,
      target: plan.dailyCalories
    });
  }

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-12">
      {/* Header */}
      <header className="flex justify-between items-center mb-10 border-b border-white/10 pb-6">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-rose-400">
            Welcome back, {session.user.name || "Athlete"}
          </h1>
          <p className="text-zinc-400 mt-1">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} • {totalCalories} / {plan.dailyCalories} kcal logged
          </p>
        </div>
        <div className="flex gap-4">
          <Link href="/api/auth/signout" className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors">
            <LogOut className="w-5 h-5" />
            <span className="hidden md:inline">Sign Out</span>
          </Link>
        </div>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Flame className="w-16 h-16" />
          </div>
          <p className="text-zinc-400 font-medium text-sm">Calories</p>
          <p className="text-3xl font-bold mt-2">{totalCalories} <span className="text-lg text-zinc-500 font-normal">/ {plan.dailyCalories} kcal</span></p>
          <div className="mt-4 w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
            <div className="h-full bg-rose-500" style={{ width: `${Math.min((totalCalories / plan.dailyCalories) * 100, 100)}%` }} />
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <p className="text-zinc-400 font-medium text-sm">Protein</p>
          <p className="text-3xl font-bold mt-2">{totalProtein}g <span className="text-lg text-zinc-500 font-normal">/ {plan.protein}g</span></p>
          <div className="mt-4 w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-500" style={{ width: `${Math.min((totalProtein / plan.protein) * 100, 100)}%` }} />
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <p className="text-zinc-400 font-medium text-sm">Carbs</p>
          <p className="text-3xl font-bold mt-2">{totalCarbs}g <span className="text-lg text-zinc-500 font-normal">/ {plan.carbs}g</span></p>
          <div className="mt-4 w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-500" style={{ width: `${Math.min((totalCarbs / plan.carbs) * 100, 100)}%` }} />
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <p className="text-zinc-400 font-medium text-sm">Fats</p>
          <p className="text-3xl font-bold mt-2">{totalFats}g <span className="text-lg text-zinc-500 font-normal">/ {plan.fats}g</span></p>
          <div className="mt-4 w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
            <div className="h-full bg-amber-500" style={{ width: `${Math.min((totalFats / plan.fats) * 100, 100)}%` }} />
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Left Column: Logging & History */}
        <div className="md:col-span-2 space-y-8">
          {/* AI Insights Card */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-900/40 to-purple-900/40 border border-indigo-500/20 backdrop-blur-sm">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-indigo-500/20 rounded-xl">
                <Activity className="w-6 h-6 text-indigo-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">AI Dietician Insights</h3>
                <p className="text-indigo-200/80 leading-relaxed text-sm">
                  {plan.explanation}
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-zinc-900/50 border border-white/5">
            <h3 className="text-xl font-bold mb-6">Log a Meal</h3>
            <form action={addFoodLog as any} className="flex gap-4 items-end">
              <div className="flex-1 space-y-1">
                <label className="text-xs text-zinc-400">What did you eat?</label>
                <Input name="name" required placeholder="e.g. 2 slices of avocado toast with 1 egg" className="bg-black/50" />
              </div>
              <Button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white whitespace-nowrap">
                <Plus className="w-4 h-4 mr-2" /> Log with AI
              </Button>
            </form>

            <div className="mt-8 space-y-4">
              <h4 className="text-sm font-semibold text-zinc-400">Today's Logs</h4>
              {todayLogs.length === 0 ? (
                <p className="text-zinc-600 text-sm">No food logged yet today.</p>
              ) : (
                todayLogs.map((log: any) => (
                  <FoodLogItem key={log.id} log={log} />
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Charts */}
        <div className="space-y-8">
          <div className="p-6 rounded-3xl bg-zinc-900/50 border border-white/5">
            <h3 className="text-xl font-bold mb-2">Weekly Trend</h3>
            <p className="text-zinc-400 text-sm mb-6">Your calorie intake over the last 7 days vs target.</p>
            <ActivityChart data={chartData} />
          </div>
        </div>
      </div>
    </div>
  );
}
