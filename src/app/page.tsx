import Link from "next/link";
import { ArrowRight, Activity, Utensils, Zap } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-indigo-500/30 overflow-hidden relative">
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-600/20 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-rose-600/20 blur-[120px]" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 w-full flex items-center justify-between px-6 py-4 md:px-12 backdrop-blur-md border-b border-white/10">
        <div className="flex items-center gap-2">
          <Zap className="h-6 w-6 text-indigo-400" />
          <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-rose-400">
            NutriSmart
          </span>
        </div>
        <div className="flex items-center gap-4 text-sm font-medium">
          <Link href="/login" className="text-zinc-400 hover:text-white transition-colors">
            Log In
          </Link>
          <Link
            href="/register"
            className="px-4 py-2 rounded-full bg-white text-black hover:bg-zinc-200 transition-colors"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-24 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-indigo-300 mb-8 backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          AI-Powered Nutrition Intelligence
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8">
          Master Your Diet.
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-rose-400">
            Automate Your Results.
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg md:text-xl text-zinc-400 mb-12">
          Stop guessing your macros. Our AI analyzes your biometrics, goals, and progress
          to generate dynamic nutrition plans that evolve with your journey.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/register"
            className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-black font-semibold text-lg hover:scale-105 transition-transform duration-300"
          >
            Start Your Journey
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 rounded-full blur-xl bg-white/30 group-hover:bg-white/50 transition-colors -z-10" />
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-24 border-t border-white/5">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors duration-300 group">
            <div className="w-12 h-12 rounded-full bg-indigo-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Zap className="w-6 h-6 text-indigo-400" />
            </div>
            <h3 className="text-xl font-bold mb-3">Dynamic AI Goals</h3>
            <p className="text-zinc-400 leading-relaxed">
              Your metabolism is dynamic. Your diet should be too. Our AI adjusts your targets based on real-time progress and weight trends.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors duration-300 group">
            <div className="w-12 h-12 rounded-full bg-rose-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Utensils className="w-6 h-6 text-rose-400" />
            </div>
            <h3 className="text-xl font-bold mb-3">Effortless Tracking</h3>
            <p className="text-zinc-400 leading-relaxed">
              Log meals instantly. From calories to macronutrient splits, get a clear picture of your daily intake without the hassle.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors duration-300 group">
            <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Activity className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-xl font-bold mb-3">Visual Insights</h3>
            <p className="text-zinc-400 leading-relaxed">
              Beautiful interactive dashboards that render your progress beautifully, keeping you motivated and on track.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
