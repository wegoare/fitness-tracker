"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

export function ActivityChart({ data }: { data: { name: string, calories: number, target: number }[] }) {
  return (
    <div className="h-[300px] w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis dataKey="name" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
          <Tooltip 
            cursor={{fill: 'rgba(255,255,255,0.05)'}}
            content={({ active, payload }) => {
              if (active && payload && payload.length) {
                const data = payload[0].payload;
                return (
                  <div className="bg-[#09090b] border border-white/10 p-4 rounded-xl shadow-2xl backdrop-blur-md">
                    <p className="text-zinc-400 text-xs font-bold uppercase tracking-wider mb-2">{data.name}</p>
                    <div className="space-y-1.5">
                      <div className="flex justify-between gap-8 items-center">
                        <span className="text-zinc-400 text-sm">Calories</span>
                        <span className="text-white font-bold text-sm">{data.calories} / {data.target}</span>
                      </div>
                      <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${data.calories > data.target ? 'bg-rose-500' : 'bg-indigo-500'}`} 
                          style={{ width: `${Math.min((data.calories / data.target) * 100, 100)}%` }} 
                        />
                      </div>
                      <div className="grid grid-cols-3 gap-4 pt-2 border-t border-white/5 mt-2">
                        <div>
                          <p className="text-[10px] text-zinc-500 uppercase">Pro</p>
                          <p className="text-xs font-bold text-indigo-400">{data.protein}g</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-zinc-500 uppercase">Carb</p>
                          <p className="text-xs font-bold text-emerald-400">{data.carbs}g</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-zinc-500 uppercase">Fat</p>
                          <p className="text-xs font-bold text-amber-400">{data.fats}g</p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }
              return null;
            }}
          />
          <Bar dataKey="calories" radius={[4, 4, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.calories > entry.target ? '#f43f5e' : '#6366f1'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
