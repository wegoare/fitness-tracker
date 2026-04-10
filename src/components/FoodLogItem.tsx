"use client";

import { useState, useEffect } from "react";
import { Trash2, Edit2, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { deleteFoodLog, updateFoodLog } from "@/app/actions/food";

export function FoodLogItem({ log }: { log: any }) {
  const [isEditing, setIsEditing] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this meal?")) {
      await deleteFoodLog(log.id);
    }
  };

  const formattedTime = mounted 
    ? new Date(log.loggedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : "";

  if (isEditing) {
    return (
      <form 
        action={async (formData) => {
          await updateFoodLog(formData);
          setIsEditing(false);
        }}
        className="p-4 rounded-xl bg-indigo-900/20 border border-indigo-500/30 space-y-3"
      >
        <input type="hidden" name="id" value={log.id} />
        <div className="grid grid-cols-2 gap-2">
          <Input name="name" defaultValue={log.name} className="bg-black/50 col-span-2" placeholder="Food name" />
          <div className="space-y-1">
            <label className="text-[10px] text-zinc-500 uppercase">Cals</label>
            <Input name="calories" type="number" defaultValue={log.calories} className="bg-black/50 h-8 text-xs" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] text-zinc-500 uppercase">Pro(g)</label>
            <Input name="protein" type="number" defaultValue={log.protein} className="bg-black/50 h-8 text-xs" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] text-zinc-500 uppercase">Carb(g)</label>
            <Input name="carbs" type="number" defaultValue={log.carbs} className="bg-black/50 h-8 text-xs" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] text-zinc-500 uppercase">Fat(g)</label>
            <Input name="fats" type="number" defaultValue={log.fats} className="bg-black/50 h-8 text-xs" />
          </div>
        </div>
        <div className="flex gap-2 justify-end">
          <Button type="button" variant="ghost" size="sm" onClick={() => setIsEditing(false)}>
            <X className="w-4 h-4 mr-1" /> Cancel
          </Button>
          <Button type="submit" size="sm" className="bg-indigo-600 hover:bg-indigo-700">
            <Check className="w-4 h-4 mr-1" /> Save
          </Button>
        </div>
      </form>
    );
  }

  return (
    <div className="group flex justify-between items-center p-4 rounded-xl bg-black/40 border border-white/5 hover:border-white/10 transition-all">
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <p className="font-semibold">{log.name}</p>
          {mounted && (
            <span className="text-[10px] bg-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded">
              {formattedTime}
            </span>
          )}
        </div>
        <p className="text-xs text-zinc-500 mt-1">
          P: {log.protein}g • C: {log.carbs}g • F: {log.fats}g
        </p>
      </div>
      <div className="flex items-center gap-4 text-right">
        <div className="mr-2">
          <p className="font-bold text-rose-400">{log.calories} kcal</p>
        </div>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button variant="ghost" size="icon" className="w-8 h-8 text-zinc-500 hover:text-white" onClick={() => setIsEditing(true)}>
            <Edit2 className="w-3.5 h-3.5" />
          </Button>
          <Button variant="ghost" size="icon" className="w-8 h-8 text-zinc-500 hover:text-rose-400" onClick={handleDelete}>
            <Trash2 className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
