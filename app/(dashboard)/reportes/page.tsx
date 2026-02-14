'use client';

/**
 * Página de Reportes
 * Muestra gráficos de ventas mensuales y por categoría
 * Incluye filtros por año y categoría, y resumen general
 */

import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import StatsCard from '@/components/ui/StatsCard';

// Datos simulados de ventas mensuales
const mockMonthlySales = [
  { month: 0, sales: 45000 },
  { month: 1, sales: 52000 },
  { month: 2, sales: 48000 },
  { month: 3, sales: 61000 },
  { month: 4, sales: 55000 },
  { month: 5, sales: 67000 },
  { month: 6, sales: 72000 },
  { month: 7, sales: 69000 },
  { month: 8, sales: 78000 },
  { month: 9, sales: 82000 },
  { month: 10, sales: 89000 },
  { month: 11, sales: 95000 },
];

// Datos simulados de ventas por categoría
const mockCategorySales = [
  { key: 'electronics', sales: 340000 },
  { key: 'computers', sales: 280000 },
  { key: 'wearables', sales: 120000 },
  { key: 'audio', sales: 85000 },
  { key: 'accessories', sales: 48000 },
];

// Colores para las barras de categoría
const categoryColors = [
  'from-emerald-500 to-emerald-400',
  'from-blue-500 to-blue-400',
  'from-violet-500 to-violet-400',
  'from-amber-500 to-amber-400',
  'from-cyan-500 to-cyan-400',
];

export default function ReportesPage() {
  const { t, language } = useLanguage();
  const [selectedYear, setSelectedYear] = useState('2024');

  // Cálculos para el resumen
  const totalRevenue = mockMonthlySales.reduce((sum, m) => sum + m.sales, 0);
  const monthlyAverage = totalRevenue / 12;
  const maxMonthlySales = Math.max(...mockMonthlySales.map(m => m.sales));
  const maxCategorySales = Math.max(...mockCategorySales.map(c => c.sales));

  /**
   * Obtener nombre traducido de categoría
   */
  const getCategoryName = (key: string) => {
    return t.reportes[key as keyof typeof t.reportes] || key;
  };

  /**
   * Formatea un número como moneda
   */
  const formatCurrency = (value: number) => {
    return '$' + value.toLocaleString(language === 'es' ? 'es-MX' : 'en-US');
  };

  return (
    <>
      {/* Filtros */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-slate-600 dark:text-slate-400">
            {t.reportes.year}:
          </label>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors"
          >
            <option value="2024">2024</option>
            <option value="2023">2023</option>
            <option value="2022">2022</option>
          </select>
        </div>
      </div>

      {/* Tarjetas de resumen */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <StatsCard
          label={t.reportes.totalRevenue}
          value={formatCurrency(totalRevenue)}
          color="emerald"
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
        />
        <StatsCard
          label={t.reportes.monthlyAverage}
          value={formatCurrency(Math.round(monthlyAverage))}
          color="blue"
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>}
        />
      </div>

      {/* Gráficos lado a lado */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfico de ventas mensuales */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-4 sm:p-5">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-6">
            {t.reportes.monthlySales} — {selectedYear}
          </h3>
          <div className="overflow-x-auto">
            <div className="flex items-end justify-between gap-1.5 h-52 min-w-[400px] px-1">
              {mockMonthlySales.map((data, index) => {
                const heightPercent = (data.sales / maxMonthlySales) * 100;
                return (
                  <div key={index} className="flex-1 flex flex-col items-center gap-1">
                    <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                      {formatCurrency(data.sales / 1000)}k
                    </span>
                    <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-t-md relative h-40">
                      <div
                        className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-emerald-500 to-emerald-400 rounded-t-md transition-all duration-500 hover:from-emerald-600 hover:to-emerald-500"
                        style={{ height: `${heightPercent}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
                      {t.chart.months[data.month]}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Gráfico de ventas por categoría (barras horizontales) */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-4 sm:p-5">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-6">
            {t.reportes.salesByCategory}
          </h3>
          <div className="space-y-4">
            {mockCategorySales.map((cat, index) => {
              const widthPercent = (cat.sales / maxCategorySales) * 100;
              return (
                <div key={cat.key}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      {getCategoryName(cat.key)}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">
                      {formatCurrency(cat.sales)}
                    </span>
                  </div>
                  <div className="w-full h-3 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${categoryColors[index]} rounded-full transition-all duration-500`}
                      style={{ width: `${widthPercent}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}

