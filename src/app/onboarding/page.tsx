"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { submitOnboarding } from "@/app/actions/onboarding";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Activity } from "lucide-react";

export default function OnboardingPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const formData = new FormData(e.currentTarget);
    
    // We get values from shadcn <Select> via hidden inputs or manually.
    // However, shadcn Select inside a form works automatically if we give it a `name`.
    // Let's implement standard controlled state for select if needed, or stick to native selects for simplicity.
    const res = await submitOnboarding(formData);
    
    setLoading(false);
    if (res?.error) {
      setError(res.error);
    } else if (res?.success) {
      router.push("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
      <div className="w-full max-w-2xl p-8 rounded-3xl bg-zinc-950 border border-white/10 backdrop-blur-xl">
        <div className="mb-8 text-center text-indigo-400">
          <Activity className="w-12 h-12 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-white">Let's Personalize Your Plan</h2>
          <p className="text-zinc-400 mt-2">Tell us about yourself so our AI can craft your perfect diet.</p>
        </div>
        
        {error && <div className="text-red-400 mb-6 text-center">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="age">Age</Label>
              <Input id="age" name="age" type="number" required placeholder="e.g. 25" className="bg-black/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="gender">Gender</Label>
              <select name="gender" required className="flex h-10 w-full rounded-md border border-zinc-800 bg-black/50 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 disabled:cursor-not-allowed disabled:opacity-50">
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="height">Height (cm)</Label>
              <Input id="height" name="height" type="number" required placeholder="e.g. 175" className="bg-black/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="weight">Weight (kg)</Label>
              <Input id="weight" name="weight" type="number" step="0.1" required placeholder="e.g. 70" className="bg-black/50" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="goal">Target Goal</Label>
              <select name="goal" required className="flex h-10 w-full rounded-md border border-zinc-800 bg-black/50 px-3 py-2 text-sm ring-offset-background disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">
                <option value="">Select your goal</option>
                <option value="Weight Loss">Weight Loss</option>
                <option value="Maintenance">Maintenance</option>
                <option value="Muscle Gain">Muscle Gain</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="dietPreference">Diet Preference</Label>
              <select name="dietPreference" required className="flex h-10 w-full rounded-md border border-zinc-800 bg-black/50 px-3 py-2 text-sm ring-offset-background disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">
                <option value="">Select a diet</option>
                <option value="No Restrictions">No Restrictions</option>
                <option value="Vegetarian">Vegetarian</option>
                <option value="Vegan">Vegan</option>
                <option value="Keto">Keto</option>
                <option value="Paleo">Paleo</option>
              </select>
            </div>
          </div>
          
          <Button type="submit" disabled={loading} className="w-full h-14 text-lg bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white shadow-lg shadow-indigo-500/20">
            {loading ? "AI is generating your plan..." : "Generate AI Nutrition Plan"}
          </Button>
        </form>
      </div>
    </div>
  );
}
