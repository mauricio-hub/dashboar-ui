'use client';

/**
 * Componente MetricsCards
 * Muestra las métricas principales del dashboard en tarjetas
 * Incluye: ventas del mes, ingresos, pedidos y producto más vendido
 */

import { useLanguage } from '@/contexts/LanguageContext';

// Datos simulados de métricas
const mockMetrics = {
  totalSales: 1247,
  totalRevenue: 89432.50,
  totalOrders: 856,
  topProduct: 'iPhone 15 Pro',
};

export default function MetricsCards() {
  const { t, language } = useLanguage();

  // Configuración de las tarjetas con sus datos y estilos
  const cards = [
    {
      label: t.metrics.totalSales,
      value: mockMetrics.totalSales.toLocaleString(),
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
      color: 'from-emerald-500 to-emerald-600',
      bgLight: 'bg-emerald-50',
      bgDark: 'dark:bg-emerald-900/20',
      textColor: 'text-emerald-600 dark:text-emerald-400',
    },
    {
      label: t.metrics.totalRevenue,
      value: `$${mockMetrics.totalRevenue.toLocaleString(language === 'es' ? 'es-MX' : 'en-US', { minimumFractionDigits: 2 })}`,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'from-blue-500 to-blue-600',
      bgLight: 'bg-blue-50',
      bgDark: 'dark:bg-blue-900/20',
      textColor: 'text-blue-600 dark:text-blue-400',
    },
    {
      label: t.metrics.totalOrders,
      value: mockMetrics.totalOrders.toLocaleString(),
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
      ),
      color: 'from-violet-500 to-violet-600',
      bgLight: 'bg-violet-50',
      bgDark: 'dark:bg-violet-900/20',
      textColor: 'text-violet-600 dark:text-violet-400',
    },
    {
      label: t.metrics.topProduct,
      value: mockMetrics.topProduct,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      ),
      color: 'from-amber-500 to-amber-600',
      bgLight: 'bg-amber-50',
      bgDark: 'dark:bg-amber-900/20',
      textColor: 'text-amber-600 dark:text-amber-400',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {cards.map((card, index) => (
        <div
          key={index}
          className="bg-white dark:bg-slate-800 rounded-xl p-5 shadow-sm border border-slate-200 dark:border-slate-700 transition-all duration-300 hover:shadow-md"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
              {card.label}
            </span>
            <div className={`p-2 rounded-lg ${card.bgLight} ${card.bgDark}`}>
              <span className={card.textColor}>{card.icon}</span>
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-800 dark:text-white">
            {card.value}
          </p>
        </div>
      ))}
    </div>
  );
}

