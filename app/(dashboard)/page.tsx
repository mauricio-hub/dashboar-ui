/**
 * Página principal del Dashboard
 * Layout compacto tipo bento grid para minimizar scroll
 * Distribuye métricas, gráficos y tabla de forma equilibrada
 */

import MetricsCards from '@/components/MetricsCards';
import SalesTable from '@/components/SalesTable';
import SalesChart from '@/components/SalesChart';
import CategoryDonutChart from '@/components/CategoryDonutChart';
import TopProductsChart from '@/components/TopProductsChart';
import PaymentMethodsChart from '@/components/PaymentMethodsChart';

export default function DashboardPage() {
  return (
    <>
      {/* Fila 1: Tarjetas de métricas */}
      <MetricsCards />

      {/* Fila 2: Ventas mensuales (60%) + Dona de categorías (40%) */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-5 mt-5">
        <div className="xl:col-span-3">
          <SalesChart />
        </div>
        <div className="xl:col-span-2">
          <CategoryDonutChart />
        </div>
      </div>

      {/* Fila 3: Top productos (40%) + Métodos de pago (60%) */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-5 mt-5">
        <div className="xl:col-span-2">
          <TopProductsChart />
        </div>
        <div className="xl:col-span-3">
          <PaymentMethodsChart />
        </div>
      </div>

      {/* Fila 4: Tabla de ventas recientes (ancho completo) */}
      <div className="mt-5">
        <SalesTable />
      </div>
    </>
  );
}
