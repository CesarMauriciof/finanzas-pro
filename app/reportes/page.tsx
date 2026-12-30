'use client';

import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const data = [
  { name: 'Alim.', gasto: 400 },
  { name: 'Moto', gasto: 300 },
  { name: 'Uni', gasto: 300 },
  { name: 'Otros', gasto: 200 },
];
const COLORS = ['#ef4444', '#3b82f6', '#8b5cf6', '#64748b'];

export default function ReportesPage() {
  return (
    <div className="p-4 md:p-8 space-y-6">
      <h1 className="text-2xl font-bold">Analítica Avanzada</h1>
      
      {/* Filtros */}
      <div className="flex gap-4">
        <input type="date" className="bg-slate-900 p-2 rounded border border-slate-800" />
        <select className="bg-slate-900 p-2 rounded border border-slate-800"><option>Todas las categorías</option></select>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Gráfico Barras */}
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
              <Bar dataKey="gasto" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Gráfico Torta */}
        <div className="bg-slate-900 p-6 rounded-xl border border-slate-800 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={data} innerRadius={60} outerRadius={80} dataKey="gasto">
                {data.map((entry, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
