'use client';

/**
 * Componente TopProductsChart
 * Gráfico de barras horizontales con los 5 productos más vendidos
 * Implementado con CSS puro, sin librerías externas
 */

import { useLanguage } from '@/contexts/LanguageContext';

// Datos simulados de los 5 productos más vendidos
const topProducts = [
  { key: 'iphone', revenue: 32450, units: 287, color: '#10b981' },
  { key: 'macbook', revenue: 28300, units: 142, color: '#3b82f6' },
  { key: 'airpods', revenue: 19800, units: 423, color: '#8b5cf6' },
  { key: 'ipad', revenue: 15600, units: 198, color: '#f59e0b' },
  { key: 'appleWatch', revenue: 12100, units: 256, color: '#06b6d4' },
];

export default function TopProductsChart() {
  const { t, language } = useLanguage();

  // Valor máximo para calcular el ancho relativo de las barras
  const maxRevenue = Math.max(...topProducts.map(p => p.revenue));

  // Mapeo de claves a nombres traducidos
  const productNames: Record<string, string> = {
    iphone: t.dashboardCharts.products.iphone,
    macbook: t.dashboardCharts.products.macbook,
    airpods: t.dashboardCharts.products.airpods,
    ipad: t.dashboardCharts.products.ipad,
    appleWatch: t.dashboardCharts.products.appleWatch,
  };

  /**
   * Formatea el valor monetario según el idioma
   */
  const formatCurrency = (value: number) => {
    return `$${value.toLocaleString(language === 'es' ? 'es-MX' : 'en-US')}`;
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-4 sm:p-5 transition-colors duration-300 h-full">
      {/* Título */}
      <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-5">
        {t.dashboardCharts.topProductsTitle}
      </h3>

      {/* Lista de productos con barras */}
      <div className="space-y-4">
        {topProducts.map((product, index) => {
          const widthPercent = (product.revenue / maxRevenue) * 100;

          return (
            <div key={product.key}>
              {/* Nombre del producto y posición */}
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  {/* Número de ranking */}
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0"
                    style={{ backgroundColor: product.color }}
                  >
                    {index + 1}
                  </span>
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-200 truncate">
                    {productNames[product.key]}
                  </span>
                </div>
                <span className="text-sm font-semibold text-slate-800 dark:text-white ml-2 flex-shrink-0">
                  {formatCurrency(product.revenue)}
                </span>
              </div>

              {/* Barra horizontal */}
              <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${widthPercent}%`,
                    backgroundColor: product.color,
                  }}
                />
              </div>

              {/* Unidades vendidas */}
              <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1">
                {product.units.toLocaleString()} {t.dashboardCharts.units}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

