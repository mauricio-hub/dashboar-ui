'use client';

/**
 * Componente SalesTable
 * Tabla de ventas recientes con información de pedidos
 * Soporta modo compacto (compact) para mostrar menos filas y columnas
 */

import { useLanguage } from '@/contexts/LanguageContext';

// Datos simulados de ventas
const mockSales = [
  { id: 'ORD-001', customer: 'María García', product: 'iPhone 15 Pro', amount: 1299.00, date: '2024-01-15', status: 'paid' },
  { id: 'ORD-002', customer: 'Juan Pérez', product: 'MacBook Air M3', amount: 1499.00, date: '2024-01-14', status: 'paid' },
  { id: 'ORD-003', customer: 'Ana López', product: 'AirPods Pro', amount: 249.00, date: '2024-01-14', status: 'pending' },
  { id: 'ORD-004', customer: 'Carlos Ruiz', product: 'iPad Pro 12.9', amount: 1099.00, date: '2024-01-13', status: 'paid' },
  { id: 'ORD-005', customer: 'Laura Martín', product: 'Apple Watch Ultra', amount: 799.00, date: '2024-01-13', status: 'cancelled' },
  { id: 'ORD-006', customer: 'Pedro Sánchez', product: 'iPhone 15', amount: 999.00, date: '2024-01-12', status: 'paid' },
  { id: 'ORD-007', customer: 'Sofia Torres', product: 'MacBook Pro 14', amount: 1999.00, date: '2024-01-12', status: 'pending' },
];

type StatusKey = 'paid' | 'pending' | 'cancelled';

interface SalesTableProps {
  compact?: boolean;
}

export default function SalesTable({ compact = false }: SalesTableProps) {
  const { t, language } = useLanguage();

  // En modo compacto solo mostrar 5 filas
  const displaySales = compact ? mockSales.slice(0, 5) : mockSales;

  /**
   * Retorna las clases CSS según el estado del pedido
   */
  const getStatusStyles = (status: StatusKey) => {
    const styles = {
      paid: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
      pending: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
      cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    };
    return styles[status];
  };

  /**
   * Retorna el texto traducido del estado
   */
  const getStatusText = (status: StatusKey) => {
    const texts = {
      paid: t.salesTable.paid,
      pending: t.salesTable.pending,
      cancelled: t.salesTable.cancelled,
    };
    return texts[status];
  };

  // Modo compacto: diseño de lista en vez de tabla ancha
  if (compact) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 transition-colors duration-300 h-full flex flex-col">
        {/* Encabezado */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-700">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white">
            {t.salesTable.title}
          </h3>
        </div>

        {/* Lista compacta de ventas */}
        <div className="flex-1 divide-y divide-slate-100 dark:divide-slate-700/50">
          {displaySales.map((sale) => (
            <div
              key={sale.id}
              className="px-4 py-3 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-slate-800 dark:text-white truncate">
                    {sale.customer}
                  </span>
                  <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-medium ${getStatusStyles(sale.status as StatusKey)}`}>
                    {getStatusText(sale.status as StatusKey)}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {sale.product}
                </p>
              </div>
              <span className="text-sm font-semibold text-slate-800 dark:text-white ml-3 flex-shrink-0">
                ${sale.amount.toLocaleString(language === 'es' ? 'es-MX' : 'en-US', { minimumFractionDigits: 2 })}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Modo completo: tabla con todas las columnas
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden transition-colors duration-300">
      {/* Encabezado de la tabla */}
      <div className="p-5 border-b border-slate-200 dark:border-slate-700">
        <h3 className="text-lg font-semibold text-slate-800 dark:text-white">
          {t.salesTable.title}
        </h3>
      </div>

      {/* Tabla responsive */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50 dark:bg-slate-900/50">
            <tr>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                {t.salesTable.orderId}
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                {t.salesTable.customer}
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                {t.salesTable.product}
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                {t.salesTable.amount}
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                {t.salesTable.date}
              </th>
              <th className="px-5 py-3 text-left text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                {t.salesTable.status}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
            {mockSales.map((sale) => (
              <tr
                key={sale.id}
                className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors duration-150"
              >
                <td className="px-5 py-4 text-sm font-medium text-slate-800 dark:text-white">
                  {sale.id}
                </td>
                <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">
                  {sale.customer}
                </td>
                <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">
                  {sale.product}
                </td>
                <td className="px-5 py-4 text-sm font-medium text-slate-800 dark:text-white">
                  ${sale.amount.toLocaleString(language === 'es' ? 'es-MX' : 'en-US', { minimumFractionDigits: 2 })}
                </td>
                <td className="px-5 py-4 text-sm text-slate-600 dark:text-slate-300">
                  {new Date(sale.date).toLocaleDateString(language === 'es' ? 'es-ES' : 'en-US')}
                </td>
                <td className="px-5 py-4">
                  <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${getStatusStyles(sale.status as StatusKey)}`}>
                    {getStatusText(sale.status as StatusKey)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
