'use client';

/**
 * Componente PaymentMethodsChart
 * Gráfico de dona (donut) con la distribución de métodos de pago
 * Incluye iconos representativos y barras de progreso
 * Implementado con CSS puro, sin librerías externas
 */

import { useLanguage } from '@/contexts/LanguageContext';

// Datos simulados de distribución de métodos de pago
const paymentData = [
  { key: 'creditCard', value: 42, amount: 37540, color: '#3b82f6' },
  { key: 'debitCard', value: 23, amount: 20547, color: '#10b981' },
  { key: 'transfer', value: 18, amount: 16078, color: '#8b5cf6' },
  { key: 'cash', value: 10, amount: 8932, color: '#f59e0b' },
  { key: 'paypal', value: 7, amount: 6251, color: '#ec4899' },
];

// Iconos SVG para cada método de pago
const paymentIcons: Record<string, JSX.Element> = {
  creditCard: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
    </svg>
  ),
  debitCard: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
    </svg>
  ),
  transfer: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
    </svg>
  ),
  cash: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  ),
  paypal: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
    </svg>
  ),
};

export default function PaymentMethodsChart() {
  const { t, language } = useLanguage();

  // Total para el centro de la dona
  const totalAmount = paymentData.reduce((sum, item) => sum + item.amount, 0);

  // Construir conic-gradient
  let cumulativePercent = 0;
  const gradientStops = paymentData.map((item) => {
    const start = cumulativePercent;
    cumulativePercent += item.value;
    return `${item.color} ${start}% ${cumulativePercent}%`;
  });
  const gradient = `conic-gradient(${gradientStops.join(', ')})`;

  // Mapeo de claves a nombres traducidos
  const methodNames: Record<string, string> = {
    creditCard: t.dashboardCharts.paymentMethods.creditCard,
    debitCard: t.dashboardCharts.paymentMethods.debitCard,
    transfer: t.dashboardCharts.paymentMethods.transfer,
    cash: t.dashboardCharts.paymentMethods.cash,
    paypal: t.dashboardCharts.paymentMethods.paypal,
  };

  /**
   * Formatea montos en formato corto (ej: $37.5k)
   */
  const formatShort = (value: number) => {
    if (value >= 1000) {
      return `$${(value / 1000).toFixed(1)}k`;
    }
    return `$${value.toLocaleString(language === 'es' ? 'es-MX' : 'en-US')}`;
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-4 sm:p-5 transition-colors duration-300 h-full">
      {/* Título */}
      <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-5">
        {t.dashboardCharts.paymentMethodsTitle}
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
              <span className="text-lg font-bold text-slate-800 dark:text-white">
                {formatShort(totalAmount)}
              </span>
              <span className="text-[10px] text-slate-500 dark:text-slate-400">Total</span>
            </div>
          </div>
        </div>

        {/* Leyenda con iconos y barras */}
        <div className="flex flex-col gap-3.5 w-full">
          {paymentData.map((item) => (
            <div key={item.key} className="flex items-center gap-3">
              {/* Icono del método de pago */}
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: `${item.color}15` }}
              >
                <span style={{ color: item.color }}>{paymentIcons[item.key]}</span>
              </div>

              {/* Nombre y barra de progreso */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-slate-600 dark:text-slate-300 truncate">
                    {methodNames[item.key]}
                  </span>
                  <span className="text-xs font-semibold text-slate-800 dark:text-white ml-2">
                    {item.value}%
                  </span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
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

