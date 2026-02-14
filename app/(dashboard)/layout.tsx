'use client';

/**
 * Layout compartido del Dashboard
 * Contiene el Sidebar y Header reutilizados en todas las páginas
 * Maneja el estado del sidebar para la vista móvil
 */

import { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Estado para controlar la visibilidad del sidebar en móvil
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 transition-colors duration-300">
      {/* Sidebar con toggle para móvil */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Contenido principal: margen para sidebar solo en desktop */}
      <div className="lg:ml-64">
        {/* Header superior con botón hamburguesa */}
        <Header onMenuToggle={() => setSidebarOpen(true)} />

        {/* Área de contenido de cada página */}
        <main className="p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

