'use client';

/**
 * Componente SalesChart
 * Gráfico de barras simulado de ventas mensuales
 * Implementado solo con CSS/divs sin librerías externas
 * Adaptado para verse bien en móvil con scroll horizontal
 */

import { useLanguage } from '@/contexts/LanguageContext';

// Datos simulados de ventas por mes (en miles)
const mockChartData = [
  { month: 0, sales: 45 },
  { month: 1, sales: 52 },
  { month: 2, sales: 48 },
  { month: 3, sales: 61 },
  { month: 4, sales: 55 },
  { month: 5, sales: 67 },
  { month: 6, sales: 72 },
  { month: 7, sales: 69 },
  { month: 8, sales: 78 },
  { month: 9, sales: 82 },
  { month: 10, sales: 89 },
  { month: 11, sales: 95 },
];

export default function SalesChart() {
  const { t } = useLanguage();

  // Valor máximo para calcular porcentajes de las barras
  const maxSales = Math.max(...mockChartData.map(d => d.sales));

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-4 sm:p-5 transition-colors duration-300 h-full">
      {/* Título del gráfico */}
      <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-6">
        {t.chart.title}
      </h3>

      {/* Contenedor del gráfico con scroll horizontal en móvil */}
      <div className="overflow-x-auto">
        <div className="flex items-end justify-between gap-1.5 sm:gap-2 h-56 sm:h-64 px-1 sm:px-2 min-w-[500px]">
          {mockChartData.map((data, index) => {
            // Calcular altura de la barra como porcentaje
            const heightPercent = (data.sales / maxSales) * 100;

            return (
              <div
                key={index}
                className="flex-1 flex flex-col items-center gap-1 sm:gap-2"
              >
                {/* Valor sobre la barra */}
                <span className="text-[10px] sm:text-xs font-medium text-slate-500 dark:text-slate-400">
                  ${data.sales}k
                </span>

                {/* Barra del gráfico */}
                <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-t-md relative h-40 sm:h-48">
                  <div
                    className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-emerald-500 to-emerald-400 rounded-t-md transition-all duration-500 hover:from-emerald-600 hover:to-emerald-500"
                    style={{ height: `${heightPercent}%` }}
                  />
                </div>

                {/* Etiqueta del mes */}
                <span className="text-[10px] sm:text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.chart.months[data.month]}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Leyenda */}
      <div className="flex items-center justify-center gap-2 mt-4 sm:mt-6 pt-4 border-t border-slate-200 dark:border-slate-700">
        <div className="w-3 h-3 rounded bg-gradient-to-t from-emerald-500 to-emerald-400" />
        <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          {t.chart.title} (USD)
        </span>
      </div>
    </div>
  );
}
