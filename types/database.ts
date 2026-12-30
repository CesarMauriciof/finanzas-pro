export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      categorias: {
        Row: {
          id: string
          user_id: string
          nombre: string
          icono: string
          color: string
          naturaleza_default: 'ingreso' | 'gasto_consumo' | 'inversion_activo' | 'prestamo_otorgado' | 'prestamo_recuperado'
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          nombre: string
          icono: string
          color: string
          naturaleza_default: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          nombre?: string
          icono?: string
          color?: string
          naturaleza_default?: string
          created_at?: string
        }
      }
      transacciones: {
        Row: {
          id: string
          user_id: string
          fecha: string
          descripcion: string
          monto: number
          naturaleza: 'ingreso' | 'gasto_consumo' | 'inversion_activo' | 'prestamo_otorgado' | 'prestamo_recuperado'
          categoria_id: string | null
          persona_vinculada: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          fecha: string
          descripcion: string
          monto: number
          naturaleza: string
          categoria_id?: string | null
          persona_vinculada?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          fecha?: string
          descripcion?: string
          monto?: number
          naturaleza?: string
          categoria_id?: string | null
          persona_vinculada?: string | null
          created_at?: string
        }
      }
    }
  }
}
