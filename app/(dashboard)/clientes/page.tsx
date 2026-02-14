'use client';

/**
 * Página de Clientes
 * Muestra métricas de clientes y tabla completa con información de contacto
 */

import { useLanguage } from '@/contexts/LanguageContext';
import StatsCard from '@/components/ui/StatsCard';
import DataTable, { Column } from '@/components/ui/DataTable';

// Datos simulados de clientes
const mockCustomers = [
  { id: 'CLI-001', name: 'María García', email: 'maria.garcia@email.com', totalPurchases: 3450.00, status: 'active' },
  { id: 'CLI-002', name: 'Juan Pérez', email: 'juan.perez@email.com', totalPurchases: 1499.00, status: 'active' },
  { id: 'CLI-003', name: 'Ana López', email: 'ana.lopez@email.com', totalPurchases: 249.00, status: 'active' },
  { id: 'CLI-004', name: 'Carlos Ruiz', email: 'carlos.ruiz@email.com', totalPurchases: 5230.00, status: 'active' },
  { id: 'CLI-005', name: 'Laura Martín', email: 'laura.martin@email.com', totalPurchases: 799.00, status: 'inactive' },
  { id: 'CLI-006', name: 'Pedro Sánchez', email: 'pedro.sanchez@email.com', totalPurchases: 2150.00, status: 'active' },
  { id: 'CLI-007', name: 'Sofia Torres', email: 'sofia.torres@email.com', totalPurchases: 4320.00, status: 'active' },
  { id: 'CLI-008', name: 'Diego Herrera', email: 'diego.herrera@email.com', totalPurchases: 599.00, status: 'active' },
  { id: 'CLI-009', name: 'Camila Flores', email: 'camila.flores@email.com', totalPurchases: 890.00, status: 'inactive' },
  { id: 'CLI-010', name: 'Roberto Díaz', email: 'roberto.diaz@email.com', totalPurchases: 3100.00, status: 'active' },
];

export default function ClientesPage() {
  const { t, language } = useLanguage();

  // Contadores para las tarjetas
  const totalCustomers = mockCustomers.length;
  const newCustomers = 4; // Simulado
  const activeCustomers = mockCustomers.filter(c => c.status === 'active').length;

  // Definición de columnas
  const columns: Column<typeof mockCustomers[0]>[] = [
    {
      key: 'id',
      header: t.clientes.customerId,
      render: (item) => <span className="font-medium text-slate-800 dark:text-white">{item.id}</span>,
    },
    {
      key: 'name',
      header: t.clientes.name,
      render: (item) => (
        <div className="flex items-center gap-3">
          {/* Avatar generado con iniciales */}
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-400 to-indigo-500 flex items-center justify-center text-white font-semibold text-xs shrink-0">
            {item.name.split(' ').map(n => n[0]).join('')}
          </div>
          <span className="font-medium text-slate-800 dark:text-white">{item.name}</span>
        </div>
      ),
    },
    {
      key: 'email',
      header: t.clientes.email,
      render: (item) => <span className="text-slate-500 dark:text-slate-400">{item.email}</span>,
    },
    {
      key: 'totalPurchases',
      header: t.clientes.totalPurchases,
      render: (item) => (
        <span className="font-medium text-slate-800 dark:text-white">
          ${item.totalPurchases.toLocaleString(language === 'es' ? 'es-MX' : 'en-US', { minimumFractionDigits: 2 })}
        </span>
      ),
    },
    {
      key: 'status',
      header: t.clientes.status,
      render: (item) => (
        <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
          item.status === 'active'
            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
            : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
        }`}>
          {item.status === 'active' ? t.clientes.active : t.clientes.inactive}
        </span>
      ),
    },
  ];

  return (
    <>
      {/* Tarjetas de métricas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <StatsCard
          label={t.clientes.totalCustomers}
          value={totalCustomers.toString()}
          color="violet"
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
        />
        <StatsCard
          label={t.clientes.newCustomers}
          value={newCustomers.toString()}
          color="cyan"
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" /></svg>}
        />
        <StatsCard
          label={t.clientes.activeCustomers}
          value={activeCustomers.toString()}
          color="emerald"
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
        />
      </div>

      {/* Tabla de clientes */}
      <DataTable
        title={t.clientes.title}
        columns={columns}
        data={mockCustomers}
      />
    </>
  );
}

