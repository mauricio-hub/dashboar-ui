'use client';

/**
 * Componente CategoryDonutChart
 * Gráfico de dona (donut) que muestra la distribución de ventas por categoría
 * Implementado con CSS puro usando conic-gradient, sin librerías externas
 */

import { useLanguage } from '@/contexts/LanguageContext';

// Datos simulados de ventas por categoría
const categoryData = [
  { key: 'electronics', value: 38, color: '#10b981' },
  { key: 'clothing', value: 24, color: '#3b82f6' },
  { key: 'home', value: 18, color: '#8b5cf6' },
  { key: 'sports', value: 12, color: '#f59e0b' },
  { key: 'books', value: 8, color: '#ef4444' },
];

export default function CategoryDonutChart() {
  const { t } = useLanguage();

  // Calcular el total para porcentajes
  const total = categoryData.reduce((sum, item) => sum + item.value, 0);

  // Construir el conic-gradient dinámicamente
  let cumulativePercent = 0;
  const gradientStops = categoryData.map((item) => {
    const start = cumulativePercent;
    cumulativePercent += (item.value / total) * 100;
    return `${item.color} ${start}% ${cumulativePercent}%`;
  });
  const gradient = `conic-gradient(${gradientStops.join(', ')})`;

  // Mapeo de claves a traducciones
  const categoryNames: Record<string, string> = {
    electronics: t.dashboardCharts.categories.electronics,
    clothing: t.dashboardCharts.categories.clothing,
    home: t.dashboardCharts.categories.home,
    sports: t.dashboardCharts.categories.sports,
    books: t.dashboardCharts.categories.books,
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-4 sm:p-5 transition-colors duration-300 h-full">
      {/* Título */}
      <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-5">
        {t.dashboardCharts.categoryTitle}
      </h3>

      <div className="flex flex-col sm:flex-row items-center gap-6">
        {/* Gráfico de dona */}
        <div className="relative flex-shrink-0">
          <div
            className="w-44 h-44 rounded-full"
            style={{ background: gradient }}
          />
          {/* Centro blanco para efecto dona */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 rounded-full bg-white dark:bg-slate-800 flex flex-col items-center justify-center transition-colors">
              <span className="text-xl font-bold text-slate-800 dark:text-white">{total}%</span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400">Total</span>
            </div>
          </div>
        </div>

        {/* Leyenda */}
        <div className="flex flex-col gap-3 w-full">
          {categoryData.map((item) => (
            <div key={item.key} className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div
                  className="w-3 h-3 rounded-full flex-shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm text-slate-600 dark:text-slate-300">
                  {categoryNames[item.key]}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-slate-800 dark:text-white">
                  {item.value}%
                </span>
                {/* Barra mini de porcentaje */}
                <div className="w-16 h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden hidden sm:block">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${item.value}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

