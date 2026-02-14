'use client';

/**
 * Página de Productos
 * Muestra métricas del inventario y tabla completa de productos
 */

import { useLanguage } from '@/contexts/LanguageContext';
import StatsCard from '@/components/ui/StatsCard';
import DataTable, { Column } from '@/components/ui/DataTable';

// Datos simulados de productos
const mockProducts = [
  { id: 'PRD-001', name: 'iPhone 15 Pro', category: 'electronics', price: 1299.00, stock: 45, status: 'active' },
  { id: 'PRD-002', name: 'MacBook Air M3', category: 'computers', price: 1499.00, stock: 32, status: 'active' },
  { id: 'PRD-003', name: 'AirPods Pro', category: 'audio', price: 249.00, stock: 0, status: 'inactive' },
  { id: 'PRD-004', name: 'iPad Pro 12.9', category: 'electronics', price: 1099.00, stock: 18, status: 'active' },
  { id: 'PRD-005', name: 'Apple Watch Ultra', category: 'wearables', price: 799.00, stock: 24, status: 'active' },
  { id: 'PRD-006', name: 'iPhone 15', category: 'electronics', price: 999.00, stock: 56, status: 'active' },
  { id: 'PRD-007', name: 'MacBook Pro 14', category: 'computers', price: 1999.00, stock: 12, status: 'active' },
  { id: 'PRD-008', name: 'AirPods Max', category: 'audio', price: 549.00, stock: 0, status: 'inactive' },
  { id: 'PRD-009', name: 'iPad Air', category: 'electronics', price: 599.00, stock: 38, status: 'active' },
  { id: 'PRD-010', name: 'Mac Mini M3', category: 'computers', price: 799.00, stock: 27, status: 'active' },
  { id: 'PRD-011', name: 'Apple Watch SE', category: 'wearables', price: 249.00, stock: 41, status: 'active' },
  { id: 'PRD-012', name: 'Magic Keyboard', category: 'accessories', price: 299.00, stock: 15, status: 'active' },
];

// Mapeo de categorías a sus claves de traducción
const categoryKeys: Record<string, string> = {
  electronics: 'electronics',
  accessories: 'accessories',
  wearables: 'wearables',
  computers: 'computers',
  audio: 'audio',
};

export default function ProductosPage() {
  const { t, language } = useLanguage();

  // Contadores para las tarjetas
  const totalProducts = mockProducts.length;
  const activeProducts = mockProducts.filter(p => p.status === 'active').length;
  const outOfStock = mockProducts.filter(p => p.stock === 0).length;

  /**
   * Traduce la categoría del producto
   */
  const getCategoryName = (category: string) => {
    const key = categoryKeys[category];
    return key ? t.productos[key as keyof typeof t.productos] : category;
  };

  // Definición de columnas
  const columns: Column<typeof mockProducts[0]>[] = [
    {
      key: 'id',
      header: t.productos.productId,
      render: (item) => <span className="font-medium text-slate-800 dark:text-white">{item.id}</span>,
    },
    {
      key: 'name',
      header: t.productos.name,
      render: (item) => <span className="font-medium text-slate-800 dark:text-white">{item.name}</span>,
    },
    {
      key: 'category',
      header: t.productos.category,
      render: (item) => (
        <span className="inline-flex px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300">
          {getCategoryName(item.category)}
        </span>
      ),
    },
    {
      key: 'price',
      header: t.productos.price,
      render: (item) => (
        <span className="font-medium text-slate-800 dark:text-white">
          ${item.price.toLocaleString(language === 'es' ? 'es-MX' : 'en-US', { minimumFractionDigits: 2 })}
        </span>
      ),
    },
    {
      key: 'stock',
      header: t.productos.stock,
      render: (item) => (
        <span className={item.stock === 0 ? 'text-red-500 font-medium' : ''}>
          {item.stock}
        </span>
      ),
    },
    {
      key: 'status',
      header: t.productos.status,
      render: (item) => (
        <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
          item.status === 'active'
            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
            : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
        }`}>
          {item.status === 'active' ? t.productos.active : t.productos.inactive}
        </span>
      ),
    },
  ];

  return (
    <>
      {/* Tarjetas de métricas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <StatsCard
          label={t.productos.totalProducts}
          value={totalProducts.toString()}
          color="blue"
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>}
        />
        <StatsCard
          label={t.productos.activeProducts}
          value={activeProducts.toString()}
          color="emerald"
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
        />
        <StatsCard
          label={t.productos.outOfStock}
          value={outOfStock.toString()}
          color="red"
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>}
        />
      </div>

      {/* Tabla de productos */}
      <DataTable
        title={t.productos.title}
        columns={columns}
        data={mockProducts}
      />
    </>
  );
}

