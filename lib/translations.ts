/**
 * Sistema de traducciones para la aplicación
 * Contiene textos en español e inglés para toda la interfaz
 * Incluye traducciones para todas las páginas del dashboard
 */

export type Language = 'es' | 'en';

export const translations = {
  es: {
    // Sidebar
    companyName: 'VentasPlus',
    menu: {
      dashboard: 'Dashboard',
      sales: 'Ventas',
      products: 'Productos',
      customers: 'Clientes',
      reports: 'Reportes',
      settings: 'Configuración',
    },
    // Títulos de página según la ruta
    pageTitles: {
      '/': 'Dashboard de Ventas',
      '/ventas': 'Ventas',
      '/productos': 'Productos',
      '/clientes': 'Clientes',
      '/reportes': 'Reportes',
      '/configuracion': 'Configuración',
    } as Record<string, string>,
    // Header
    pageTitle: 'Dashboard de Ventas',
    profile: 'Perfil',
    // Métricas del dashboard
    metrics: {
      totalSales: 'Ventas del Mes',
      totalRevenue: 'Ingresos Totales',
      totalOrders: 'Pedidos',
      topProduct: 'Producto Más Vendido',
    },
    // Tabla de ventas del dashboard
    salesTable: {
      title: 'Ventas Recientes',
      orderId: 'ID Pedido',
      customer: 'Cliente',
      product: 'Producto',
      amount: 'Monto',
      date: 'Fecha',
      status: 'Estado',
      paid: 'Pagado',
      pending: 'Pendiente',
      cancelled: 'Cancelado',
    },
    // Gráfico del dashboard
    chart: {
      title: 'Ventas Mensuales',
      months: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
    },
    // Gráficas adicionales del dashboard
    dashboardCharts: {
      categoryTitle: 'Ventas por Categoría',
      topProductsTitle: 'Top 5 Productos',
      paymentMethodsTitle: 'Métodos de Pago',
      revenue: 'Ingresos',
      units: 'unidades',
      categories: {
        electronics: 'Electrónica',
        clothing: 'Ropa',
        home: 'Hogar',
        sports: 'Deportes',
        books: 'Libros',
      },
      products: {
        iphone: 'iPhone 15 Pro',
        macbook: 'MacBook Air M3',
        airpods: 'AirPods Pro',
        ipad: 'iPad Air',
        appleWatch: 'Apple Watch S9',
      },
      paymentMethods: {
        creditCard: 'Tarjeta de Crédito',
        debitCard: 'Tarjeta de Débito',
        transfer: 'Transferencia',
        cash: 'Efectivo',
        paypal: 'PayPal',
      },
    },
    // Tema
    theme: {
      light: 'Claro',
      dark: 'Oscuro',
    },
    // Comunes
    common: {
      search: 'Buscar...',
      all: 'Todos',
      active: 'Activo',
      inactive: 'Inactivo',
      noResults: 'Sin resultados',
    },
    // Página Ventas
    ventas: {
      dailySales: 'Ventas del Día',
      monthlySales: 'Ventas del Mes',
      pendingOrders: 'Pedidos Pendientes',
      searchPlaceholder: 'Buscar por cliente o producto...',
      filterByStatus: 'Filtrar por estado',
      orderId: 'ID Pedido',
      customer: 'Cliente',
      product: 'Producto',
      amount: 'Monto',
      date: 'Fecha',
      status: 'Estado',
      paid: 'Pagado',
      pending: 'Pendiente',
      cancelled: 'Cancelado',
      title: 'Listado de Ventas',
    },
    // Página Productos
    productos: {
      totalProducts: 'Total Productos',
      activeProducts: 'Productos Activos',
      outOfStock: 'Sin Stock',
      productId: 'ID Producto',
      name: 'Nombre',
      category: 'Categoría',
      price: 'Precio',
      stock: 'Stock',
      status: 'Estado',
      active: 'Activo',
      inactive: 'Inactivo',
      title: 'Catálogo de Productos',
      electronics: 'Electrónica',
      accessories: 'Accesorios',
      wearables: 'Wearables',
      computers: 'Computadoras',
      audio: 'Audio',
    },
    // Página Clientes
    clientes: {
      totalCustomers: 'Total Clientes',
      newCustomers: 'Clientes Nuevos del Mes',
      activeCustomers: 'Clientes Activos',
      customerId: 'ID Cliente',
      name: 'Nombre',
      email: 'Email',
      totalPurchases: 'Total Compras',
      status: 'Estado',
      active: 'Activo',
      inactive: 'Inactivo',
      title: 'Listado de Clientes',
    },
    // Página Reportes
    reportes: {
      monthlySales: 'Ventas Mensuales',
      salesByCategory: 'Ventas por Categoría',
      year: 'Año',
      category: 'Categoría',
      allCategories: 'Todas las Categorías',
      totalRevenue: 'Total Ingresos',
      monthlyAverage: 'Promedio Mensual',
      summary: 'Resumen General',
      electronics: 'Electrónica',
      accessories: 'Accesorios',
      wearables: 'Wearables',
      computers: 'Computadoras',
      audio: 'Audio',
    },
    // Página Configuración
    configuracion: {
      userProfile: 'Perfil de Usuario',
      name: 'Nombre',
      email: 'Correo Electrónico',
      preferences: 'Preferencias',
      language: 'Idioma',
      theme: 'Tema',
      saveChanges: 'Guardar Cambios',
      saved: '¡Cambios guardados!',
      spanish: 'Español',
      english: 'Inglés',
      lightTheme: 'Claro',
      darkTheme: 'Oscuro',
    },
  },
  en: {
    // Sidebar
    companyName: 'VentasPlus',
    menu: {
      dashboard: 'Dashboard',
      sales: 'Sales',
      products: 'Products',
      customers: 'Customers',
      reports: 'Reports',
      settings: 'Settings',
    },
    // Page titles by route
    pageTitles: {
      '/': 'Sales Dashboard',
      '/ventas': 'Sales',
      '/productos': 'Products',
      '/clientes': 'Customers',
      '/reportes': 'Reports',
      '/configuracion': 'Settings',
    } as Record<string, string>,
    // Header
    pageTitle: 'Sales Dashboard',
    profile: 'Profile',
    // Dashboard metrics
    metrics: {
      totalSales: 'Monthly Sales',
      totalRevenue: 'Total Revenue',
      totalOrders: 'Orders',
      topProduct: 'Top Product',
    },
    // Dashboard sales table
    salesTable: {
      title: 'Recent Sales',
      orderId: 'Order ID',
      customer: 'Customer',
      product: 'Product',
      amount: 'Amount',
      date: 'Date',
      status: 'Status',
      paid: 'Paid',
      pending: 'Pending',
      cancelled: 'Cancelled',
    },
    // Dashboard chart
    chart: {
      title: 'Monthly Sales',
      months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    },
    // Additional dashboard charts
    dashboardCharts: {
      categoryTitle: 'Sales by Category',
      topProductsTitle: 'Top 5 Products',
      paymentMethodsTitle: 'Payment Methods',
      revenue: 'Revenue',
      units: 'units',
      categories: {
        electronics: 'Electronics',
        clothing: 'Clothing',
        home: 'Home',
        sports: 'Sports',
        books: 'Books',
      },
      products: {
        iphone: 'iPhone 15 Pro',
        macbook: 'MacBook Air M3',
        airpods: 'AirPods Pro',
        ipad: 'iPad Air',
        appleWatch: 'Apple Watch S9',
      },
      paymentMethods: {
        creditCard: 'Credit Card',
        debitCard: 'Debit Card',
        transfer: 'Bank Transfer',
        cash: 'Cash',
        paypal: 'PayPal',
      },
    },
    // Theme
    theme: {
      light: 'Light',
      dark: 'Dark',
    },
    // Common
    common: {
      search: 'Search...',
      all: 'All',
      active: 'Active',
      inactive: 'Inactive',
      noResults: 'No results',
    },
    // Sales page
    ventas: {
      dailySales: 'Daily Sales',
      monthlySales: 'Monthly Sales',
      pendingOrders: 'Pending Orders',
      searchPlaceholder: 'Search by customer or product...',
      filterByStatus: 'Filter by status',
      orderId: 'Order ID',
      customer: 'Customer',
      product: 'Product',
      amount: 'Amount',
      date: 'Date',
      status: 'Status',
      paid: 'Paid',
      pending: 'Pending',
      cancelled: 'Cancelled',
      title: 'Sales List',
    },
    // Products page
    productos: {
      totalProducts: 'Total Products',
      activeProducts: 'Active Products',
      outOfStock: 'Out of Stock',
      productId: 'Product ID',
      name: 'Name',
      category: 'Category',
      price: 'Price',
      stock: 'Stock',
      status: 'Status',
      active: 'Active',
      inactive: 'Inactive',
      title: 'Product Catalog',
      electronics: 'Electronics',
      accessories: 'Accessories',
      wearables: 'Wearables',
      computers: 'Computers',
      audio: 'Audio',
    },
    // Customers page
    clientes: {
      totalCustomers: 'Total Customers',
      newCustomers: 'New Customers This Month',
      activeCustomers: 'Active Customers',
      customerId: 'Customer ID',
      name: 'Name',
      email: 'Email',
      totalPurchases: 'Total Purchases',
      status: 'Status',
      active: 'Active',
      inactive: 'Inactive',
      title: 'Customer List',
    },
    // Reports page
    reportes: {
      monthlySales: 'Monthly Sales',
      salesByCategory: 'Sales by Category',
      year: 'Year',
      category: 'Category',
      allCategories: 'All Categories',
      totalRevenue: 'Total Revenue',
      monthlyAverage: 'Monthly Average',
      summary: 'General Summary',
      electronics: 'Electronics',
      accessories: 'Accessories',
      wearables: 'Wearables',
      computers: 'Computers',
      audio: 'Audio',
    },
    // Settings page
    configuracion: {
      userProfile: 'User Profile',
      name: 'Name',
      email: 'Email',
      preferences: 'Preferences',
      language: 'Language',
      theme: 'Theme',
      saveChanges: 'Save Changes',
      saved: 'Changes saved!',
      spanish: 'Spanish',
      english: 'English',
      lightTheme: 'Light',
      darkTheme: 'Dark',
    },
  },
} as const;

export type Translations = (typeof translations)['es'];
