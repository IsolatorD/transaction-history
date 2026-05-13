# Historial de Transacciones

Módulo de historial de transacciones para operadores internos de un banco digital. Permite revisar, filtrar y exportar los movimientos de las cuentas de clientes.

## 🚀 Características

### Funcionalidades Principales

- **Tabla de transacciones** con columnas: fecha, descripción, tipo, estado, monto con moneda, cuenta origen
- **Formateo de monedas** usando `Intl.NumberFormat`:
  - USD/EUR: símbolo y 2 decimales → `$1,234.56`
  - CLP: sin decimales → `$1.234`
  - BTC: 8 decimales → `₿0.00123456`
- **Código de colores**:
  - Débitos en rojo, créditos en verde
  - Transacciones fallidas con fondo diferenciado
- **Filtros avanzados**:
  - Rango de fechas (desde/hasta)
  - Tipo de transacción (crédito/débito)
  - Estado (completado/pendiente/fallido)
  - Moneda (USD/EUR/CLP/BTC)
  - Rango de montos (mínimo/máximo)
  - Búsqueda por descripción con debounce de 300ms
  - Sincronización con URL query params
- **Paginación server-side simulada**:
  - Opciones: 10, 25, 50 registros por página
  - Delay simulado de 600ms
  - Errores aleatorios (10% de las veces)
- **Exportación a CSV**:
  - Exporta solo registros filtrados
  - Nombre: `movimientos-{fecha-actual}.csv`
  - Headers en español
  - Montos como números planos

### Características Bonus

✅ **Tooltip con cuenta destino** al hacer hover sobre cuenta origen  
✅ **Ordenamiento por columna** (fecha, monto) manteniendo filtros activos  
✅ **Persistencia de pageSize** en localStorage

## 🏗️ Arquitectura

El proyecto sigue **Atomic Design** para una estructura limpia y escalable:

```
src/
├── components/
│   ├── atoms/          # Componentes básicos (Button, Input, Badge, etc.)
│   ├── molecules/      # Combinaciones simples (FilterInput, Pagination, etc.)
│   ├── organisms/      # Componentes complejos (TransactionTable, FilterPanel)
│   └── templates/      # Layouts de página
├── pages/              # Páginas completas
├── hooks/              # Custom hooks (useTransactions, useDebounce, etc.)
├── services/           # Lógica de negocio y API mock
├── utils/              # Funciones auxiliares (formatters, CSV export)
├── types/              # Definiciones TypeScript
└── data/               # Datos mock (200 transacciones)
```

## 🛠️ Tecnologías

- **React 19** + **TypeScript 6** (sin `any`)
- **Vite 8** para desarrollo y build
- **Tailwind CSS 4** para estilos
- **Custom Hooks** para lógica reutilizable
- **URLSearchParams** para sincronización de filtros con URL

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Build para producción
npm run build

# Preview del build
npm run preview
```

## 🎯 Uso

1. Abre el navegador en `http://localhost:5173`
2. Usa los filtros para buscar transacciones específicas
3. Haz clic en las columnas "Fecha" o "Monto" para ordenar
4. Cambia el tamaño de página según necesites
5. Exporta los resultados filtrados a CSV

## 📊 Datos Mock

El proyecto incluye 200 transacciones generadas aleatoriamente con:
- Fechas entre enero 2024 y mayo 2026
- Múltiples monedas (USD, EUR, CLP, BTC)
- Diferentes tipos (crédito/débito)
- Varios estados (completado/pendiente/fallido)
- Descripciones variadas

## 🎨 Componentes Destacados

### Custom Hooks

- **`useTransactions`**: Encapsula fetching, paginación y filtros
- **`useDebounce`**: Debounce de 300ms para búsqueda
- **`useLocalStorage`**: Persistencia de preferencias

### Manejo de Estados

- **Loading**: Skeleton loaders (no spinners genéricos)
- **Error**: Mensaje con opción de reintentar
- **Empty**: Mensaje cuando no hay resultados
- **Success**: Tabla con datos

## 🔍 Detalles Técnicos

### Tipado TypeScript

Todo el código está completamente tipado sin usar `any`:
- Interfaces para Transaction, Filters, FetchParams, etc.
- Props tipadas en todos los componentes
- Funciones auxiliares con tipos explícitos

### Paginación Server-Side

La función `fetchTransactions` simula un servidor real:
- Aplica filtros sobre el dataset completo
- Retorna solo el slice correspondiente a la página actual
- Incluye metadata (total, totalPages, etc.)

### Sincronización con URL

Los filtros se reflejan en la URL como query params:
```
?dateFrom=2024-01-01&type=credit&status=completed&search=pago
```

Esto permite:
- Compartir URLs con filtros aplicados
- Navegación con botones del navegador
- Bookmarking de búsquedas

