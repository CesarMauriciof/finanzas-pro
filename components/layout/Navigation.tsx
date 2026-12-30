'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, ReceiptText, Upload, Plus } from 'lucide-react';

export default function Navigation() {
  const pathname = usePathname();

  if (pathname === '/login') return null;

  const navItems = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Reportes', href: '/reportes', icon: ReceiptText },
    { name: 'Importar', href: '/importar', icon: Upload },
  ];

  return (
    <>
      {/* Barra Inferior Móvil */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around bg-slate-900 border-t border-slate-800 p-4 md:hidden">
        {navItems.map((item) => (
          <Link key={item.name} href={item.href} className={`flex flex-col items-center gap-1 ${pathname === item.href ? 'text-blue-500' : 'text-slate-400'}`}>
            <item.icon size={24} />
            <span className="text-xs">{item.name}</span>
          </Link>
        ))}
      </nav>

      {/* Barra Lateral Escritorio */}
      <nav className="hidden md:flex fixed left-0 top-0 h-screen w-64 flex-col bg-slate-900 border-r border-slate-800 p-6 gap-8">
        <h1 className="text-xl font-bold text-white">FinanzasPro</h1>
        <div className="flex flex-col gap-4">
          {navItems.map((item) => (
            <Link key={item.name} href={item.href} className={`flex items-center gap-3 p-3 rounded-lg ${pathname === item.href ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'}`}>
              <item.icon size={20} />
              {item.name}
            </Link>
          ))}
        </div>
      </nav>
      
      {/* Espaciador para contenido principal en escritorio */}
      <div className="hidden md:block w-64" />
    </>
  );
}
