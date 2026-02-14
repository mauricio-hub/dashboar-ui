'use client';

/**
 * Página de Ventas
 * Muestra métricas de ventas, tabla completa con buscador y filtros por estado
 */

import { useState, useMemo } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import StatsCard from '@/components/ui/StatsCard';
import DataTable, { Column } from '@/components/ui/DataTable';

// Datos simulados de ventas
const mockSales = [
  { id: 'ORD-001', customer: 'María García', product: 'iPhone 15 Pro', amount: 1299.00, date: '2024-01-15', status: 'paid' },
  { id: 'ORD-002', customer: 'Juan Pérez', product: 'MacBook Air M3', amount: 1499.00, date: '2024-01-14', status: 'paid' },
  { id: 'ORD-003', customer: 'Ana López', product: 'AirPods Pro', amount: 249.00, date: '2024-01-14', status: 'pending' },
  { id: 'ORD-004', customer: 'Carlos Ruiz', product: 'iPad Pro 12.9', amount: 1099.00, date: '2024-01-13', status: 'paid' },
  { id: 'ORD-005', customer: 'Laura Martín', product: 'Apple Watch Ultra', amount: 799.00, date: '2024-01-13', status: 'cancelled' },
  { id: 'ORD-006', customer: 'Pedro Sánchez', product: 'iPhone 15', amount: 999.00, date: '2024-01-12', status: 'paid' },
  { id: 'ORD-007', customer: 'Sofia Torres', product: 'MacBook Pro 14', amount: 1999.00, date: '2024-01-12', status: 'pending' },
  { id: 'ORD-008', customer: 'Diego Herrera', product: 'iPad Air', amount: 599.00, date: '2024-01-11', status: 'paid' },
  { id: 'ORD-009', customer: 'Camila Flores', product: 'AirPods Max', amount: 549.00, date: '2024-01-11', status: 'cancelled' },
  { id: 'ORD-010', customer: 'Roberto Díaz', product: 'Mac Mini M3', amount: 799.00, date: '2024-01-10', status: 'paid' },
];

type StatusKey = 'paid' | 'pending' | 'cancelled';

export default function VentasPage() {
  const { t, language } = useLanguage();

  // Estado para el buscador y filtro
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  /**
   * Retorna las clases CSS y texto para el badge de estado
   */
  const getStatusBadge = (status: StatusKey) => {
    const config = {
      paid: { style: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400', label: t.ventas.paid },
      pending: { style: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400', label: t.ventas.pending },
      cancelled: { style: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400', label: t.ventas.cancelled },
    };
    return config[status];
  };

  /**
   * Filtra las ventas según el término de búsqueda y estado seleccionado
   */
  const filteredSales = useMemo(() => {
    return mockSales.filter((sale) => {
      const matchesSearch =
        sale.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sale.product.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || sale.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [searchTerm, statusFilter]);

  // Definición de columnas para la tabla
  const columns: Column<typeof mockSales[0]>[] = [
    {
      key: 'id',
      header: t.ventas.orderId,
      render: (item) => <span className="font-medium text-slate-800 dark:text-white">{item.id}</span>,
    },
    { key: 'customer', header: t.ventas.customer },
    { key: 'product', header: t.ventas.product },
    {
      key: 'amount',
      header: t.ventas.amount,
      render: (item) => (
        <span className="font-medium text-slate-800 dark:text-white">
          ${item.amount.toLocaleString(language === 'es' ? 'es-MX' : 'en-US', { minimumFractionDigits: 2 })}
        </span>
      ),
    },
    {
      key: 'date',
      header: t.ventas.date,
      render: (item) => new Date(item.date).toLocaleDateString(language === 'es' ? 'es-ES' : 'en-US'),
    },
    {
      key: 'status',
      header: t.ventas.status,
      render: (item) => {
        const badge = getStatusBadge(item.status as StatusKey);
        return (
          <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${badge.style}`}>
            {badge.label}
          </span>
        );
      },
    },
  ];

  // Contadores para las tarjetas de métricas
  const dailySales = mockSales.filter(s => s.date === '2024-01-15').length;
  const pendingOrders = mockSales.filter(s => s.status === 'pending').length;

  return (
    <>
      {/* Tarjetas de métricas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <StatsCard
          label={t.ventas.dailySales}
          value={dailySales.toString()}
          color="emerald"
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>}
        />
        <StatsCard
          label={t.ventas.monthlySales}
          value={mockSales.length.toString()}
          color="blue"
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>}
        />
        <StatsCard
          label={t.ventas.pendingOrders}
          value={pendingOrders.toString()}
          color="amber"
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
        />
      </div>

      {/* Buscador y filtros */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        {/* Buscador */}
        <div className="flex-1 relative">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={t.ventas.searchPlaceholder}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors"
          />
        </div>

        {/* Filtro por estado */}
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors"
        >
          <option value="all">{t.common.all}</option>
          <option value="paid">{t.ventas.paid}</option>
          <option value="pending">{t.ventas.pending}</option>
          <option value="cancelled">{t.ventas.cancelled}</option>
        </select>
      </div>

      {/* Tabla de ventas */}
      <DataTable
        title={t.ventas.title}
        columns={columns}
        data={filteredSales}
      />
    </>
  );
}

