'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { X } from 'lucide-react';

export default function TransactionModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [categorias, setCategorias] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  // Cargar categorías al abrir el modal
  useEffect(() => {
    if (isOpen) {
      supabase.from('categorias').select('*').then(({ data }) => setCategorias(data || []));
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    
    const { data: { user } } = await supabase.auth.getUser();
    
    await supabase.from('transacciones').insert({
      user_id: user?.id,
      fecha: new Date().toISOString().split('T')[0],
      descripcion: formData.get('descripcion'),
      monto: Number(formData.get('monto')),
      naturaleza: formData.get('naturaleza'),
      categoria_id: formData.get('categoria_id'),
    });

    setLoading(false);
    onClose();
    router.refresh(); // Actualiza los KPIs
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="bg-slate-900 p-6 rounded-xl w-full max-w-md space-y-4 border border-slate-800">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">Nueva Transacción</h2>
          <button onClick={onClose} type="button"><X /></button>
        </div>
        
        <select name="naturaleza" className="w-full bg-slate-800 p-3 rounded" required>
          <option value="gasto_consumo">Gasto de Consumo</option>
          <option value="ingreso">Ingreso</option>
          <option value="inversion_activo">Inversión</option>
          <option value="prestamo_otorgado">Préstamo Otorgado</option>
        </select>

        <select name="categoria_id" className="w-full bg-slate-800 p-3 rounded" required>
          {categorias.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}
        </select>

        <input name="monto" type="number" placeholder="Monto (COP)" className="w-full bg-slate-800 p-3 rounded" required />
        <input name="descripcion" type="text" placeholder="Descripción" className="w-full bg-slate-800 p-3 rounded" required />

        <button disabled={loading} className="w-full bg-blue-600 p-3 rounded font-bold">
          {loading ? 'Guardando...' : 'Guardar'}
        </button>
      </form>
    </div>
  );
}
