Quiero que crees únicamente la INTERFAZ GRÁFICA (UI) de una aplicación web usando Next.js con App Router.

El propósito de la aplicación es:
Dashboard de ventas para una empresa ficticia que vende productos online.

No quiero lógica compleja ni conexión a backend.
Solo componentes visuales usando datos simulados (mock data).

Requisitos generales:
- Usar Tailwind CSS para estilos
- Diseño tipo dashboard moderno y profesional
- Layout con sidebar + header + contenido principal
- Código limpio, modular y fácil de mantener
- Componentes reutilizables
- Responsive (desktop y móvil)
- Comentarios en español explicando cada componente y su función

Requisitos adicionales IMPORTANTES:
- Implementar Dark Mode (modo claro y modo oscuro)
- Implementar manejo de idioma Español / Inglés (i18n simple)
- Botón para cambiar tema (light/dark)
- Botón para cambiar idioma (ES / EN)
- No usar librerías externas para internacionalización
- Usar un objeto de traducciones simple (por ejemplo: translations.es y translations.en)

Estructura de componentes:

1. Layout principal:
   - Sidebar
   - Header
   - MainContent

2. Sidebar:
   - Logo de la empresa ficticia (texto)
   - Menú con las siguientes opciones:
     - Dashboard
     - Ventas
     - Productos
     - Clientes
     - Reportes
     - Configuración
   - Los textos deben cambiar según el idioma seleccionado

3. Header:
   - Título de la sección actual (por ejemplo: "Dashboard de Ventas")
   - Botón de perfil de usuario (avatar simulado)
   - Botón para cambiar idioma (ES / EN)
   - Botón para cambiar tema (Light / Dark)

4. MainContent:

   4.1 Sección de métricas (cards):
       - Total de ventas del mes
       - Ingresos totales
       - Número de pedidos
       - Producto más vendido

   4.2 Sección de tabla:
       - Tabla de ventas recientes
       - Columnas:
         - ID pedido
         - Cliente
         - Producto
         - Monto
         - Fecha
         - Estado (Pagado / Pendiente / Cancelado)

   4.3 Sección de gráfico (simulado sin librerías externas):
       - Área visual que represente un gráfico de barras o líneas de ventas mensuales
       - Puede hacerse con divs y estilos

Detalles técnicos:
- Usar componentes funcionales
- Separar los componentes en carpeta /components
- Usar mock data como arrays dentro de los componentes
- No usar librerías externas de gráficos
- No usar autenticación
- No usar backend
- No usar API real

Convenciones:
- Nombrar los componentes como:
  Sidebar.tsx
  Header.tsx
  MetricsCards.tsx
  SalesTable.tsx
  SalesChart.tsx
- Crear un layout general que los integre

Internacionalización (i18n):
- Crear un archivo de traducciones, por ejemplo:
  /lib/translations.ts
- Debe tener estructura:
  {
    es: { ... },
    en: { ... }
  }
- Todos los textos visibles deben salir del sistema de traducciones

Dark Mode:
- Usar clases de Tailwind (dark:)
- Implementar estado global para el tema
- Guardar preferencia en localStorage

Requisitos de documentación:
- Cada componente debe incluir un comentario en español describiendo qué representa en la aplicación
- Las funciones deben tener comentarios explicando qué hacen
- Las variables deben tener nombres claros en inglés

Objetivo:
Que la aplicación se vea como un dashboard real de una empresa, aunque sea solo UI estática.

Concéntrate solo en estructura, diseño y legibilidad del código.
No inventes backend.
No implementes lógica compleja.
No agregues funcionalidades innecesarias.
