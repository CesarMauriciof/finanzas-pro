'use client';

import { useState, useEffect } from 'react';
import { Plus, TrendingUp, Wallet, ArrowDownRight, ArrowUpRight } from 'lucide-react';
import TransactionModal from '@/components/ui/TransactionModal';
import { createClient } from '@/lib/supabase/client';

export default function DashboardPage() {
  const [periodo, setPeriodo] = useState('mes_actual');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [kpis, setKpis] = useState({ ingresos: 0, gastos: 0, inversiones: 0, saldo: 0 });
  const supabase = createClient();

  useEffect(() => {
    async function fetchData() {
      const { data: transacciones } = await supabase.from('transacciones').select('*');
      
      const ingresos = transacciones?.filter(t => t.naturaleza === 'ingreso').reduce((acc, t) => acc + t.monto, 0) || 0;
      const gastos = transacciones?.filter(t => t.naturaleza === 'gasto_consumo').reduce((acc, t) => acc + t.monto, 0) || 0;
      const inv = transacciones?.filter(t => t.naturaleza === 'inversion_activo').reduce((acc, t) => acc + t.monto, 0) || 0;
      const rec = transacciones?.filter(t => t.naturaleza === 'prestamo_recuperado').reduce((acc, t) => acc + t.monto, 0) || 0;
      const otg = transacciones?.filter(t => t.naturaleza === 'prestamo_otorgado').reduce((acc, t) => acc + t.monto, 0) || 0;

      setKpis({
        ingresos,
        gastos,
        inversiones: inv,
        saldo: (ingresos + rec) - (gastos + inv + otg)
      });
    }
    fetchData();
  }, []);

  const cards = [
    { title: 'Ingresos Reales', value: kpis.ingresos, icon: ArrowUpRight, color: 'text-emerald-500' },
    { title: 'Gasto de Vida', value: kpis.gastos, icon: ArrowDownRight, color: 'text-red-500' },
    { title: 'Patrimonio', value: kpis.inversiones, icon: TrendingUp, color: 'text-blue-500' },
    { title: 'Saldo Caja', value: kpis.saldo, icon: Wallet, color: 'text-white' },
  ];

  return (
    <div className="p-4 md:p-8 space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {cards.map((kpi) => (
          <div key={kpi.title} className="bg-slate-900 p-6 rounded-xl border border-slate-800">
            <kpi.icon className={`${kpi.color} mb-2`} size={24} />
            <div className="text-slate-400 text-sm">{kpi.title}</div>
            <div className="text-xl font-bold">$ {kpi.value.toLocaleString('es-CO')}</div>
          </div>
        ))}
      </div>

      <button onClick={() => setIsModalOpen(true)} className="fixed bottom-20 right-6 md:bottom-10 md:right-10 bg-blue-600 p-4 rounded-full shadow-lg text-white hover:bg-blue-500">
        <Plus size={32} />
      </button>

      <TransactionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
