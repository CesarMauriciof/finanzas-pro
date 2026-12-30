'use client';

import { useState } from 'react';
import Papa from 'papaparse';
import { createClient } from '@/lib/supabase/client';

export default function ImportarPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      Papa.parse(file, {
        header: true,
        complete: (results) => setData(results.data),
      });
    }
  };

  const handleImport = async () => {
    setLoading(true);
    try {
      const { data: categorias, error: catError } = await supabase.from('categorias').select('id, nombre');
      if (catError) throw new Error("Error cargando categorías: " + catError.message);
      
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("No hay usuario autenticado");

      const transacciones = data.map(row => {
        const categoria = categorias?.find(c => c.nombre.trim() === row.categoria?.trim());
        return {
          user_id: user.id,
          fecha: row.fecha,
          descripcion: row.descripcion,
          monto: Number(row.monto),
          naturaleza: row.naturaleza,
          categoria_id: categoria?.id || null,
          persona_vinculada: row.persona_vinculada
        };
      });

      const { error: insError } = await supabase.from('transacciones').insert(transacciones);
      
      if (insError) {
        console.error("Error detallado de Supabase:", insError);
        alert("Error al guardar: " + insError.message);
      } else {
        alert('Importación exitosa');
        setData([]); // Limpiar vista previa
      }
    } catch (err: any) {
      console.error(err);
      alert("Error general: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 md:p-8 space-y-6">
      <h1 className="text-2xl font-bold">Importar Historial</h1>
      
      <div className="border-2 border-dashed border-slate-700 rounded-xl p-12 flex flex-col items-center justify-center text-slate-400">
        <input type="file" accept=".csv" onChange={handleFileUpload} className="hidden" id="fileInput" />
        <label htmlFor="fileInput" className="cursor-pointer bg-slate-800 px-6 py-3 rounded-lg hover:bg-slate-700">Seleccionar CSV</label>
      </div>

      {data.length > 0 && (
        <button onClick={handleImport} disabled={loading} className="bg-blue-600 px-6 py-3 rounded-lg font-bold">
          {loading ? 'Importando...' : `Importar ${data.length} registros`}
        </button>
      )}
    </div>
  );
}
