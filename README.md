# Tendencias - Dashboard Analítico

![Angular](https://img.shields.io/badge/Angular-20.2.0-red?logo=angular)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-blue?logo=typescript)
![Chart.js](https://img.shields.io/badge/Chart.js-4.5.1-orange?logo=chartdotjs)
![License](https://img.shields.io/badge/license-MIT-green)

Dashboard interactivo desarrollado en Angular que visualiza estadísticas y tendencias de videojuegos de Steam. El proyecto consume una API REST para mostrar análisis sobre los juegos más jugados, géneros populares, calificaciones de Metacritic y tendencias anuales de publicaciones.

## Demo en Vivo

**URL del proyecto:** [https://brayanyate.github.io/tendencias-final/](https://brayanyate.github.io/tendencias-final/)

## Descripción del Proyecto

Este dashboard proporciona visualizaciones interactivas que responden a preguntas clave sobre la industria de los videojuegos:

### Funcionalidades Principales

1. **Top Juegos Más Jugados**
   - Tabla clasificada con los juegos que tienen mayor número de jugadores activos
   - Información detallada del ranking y cantidad de jugadores

2. **Juegos Publicados por Año**
   - Gráfico de líneas que muestra la evolución temporal de publicaciones de juegos
   - Desglose por géneros para identificar tendencias en diferentes categorías
   - Visualización de patrones históricos desde los primeros años hasta la actualidad

3. ** Géneros Más Populares**
   - Gráfico circular (pie chart) que muestra la distribución de géneros
   - Porcentajes de popularidad de cada categoría de juegos
   - Análisis de preferencias del mercado

4. **Top Juegos según Metacritic**
   - Gráfico de barras horizontales con los juegos mejor calificados
   - Puntuaciones de Metacritic para los títulos más aclamados
   - Comparativa visual de calidad entre títulos destacados

## Tecnologías Utilizadas

### Frontend
- **Angular 20.2.0**: Framework principal para la aplicación SPA
- **TypeScript 5.9.2**: Lenguaje de programación tipado
- **RxJS 7.8.0**: Programación reactiva para manejo de datos asíncronos
- **SCSS**: Preprocesador CSS para estilos modulares

### Visualización de Datos
- **Chart.js 4.5.1**: Biblioteca para gráficos interactivos
- **ng2-charts 8.0.0**: Wrapper de Chart.js para Angular
- Tipos de gráficos implementados:
  - Gráficos de líneas (Line Charts)
  - Gráficos de barras (Bar Charts)
  - Gráficos circulares (Pie Charts)
  - Tablas de datos

### UI/UX
- **Angular CDK 20.2.14**: Components Development Kit para funcionalidades avanzadas
- Diseño responsive con sidebar colapsable
- Topbar con controles de navegación
- Grid layout adaptativo para las tarjetas de visualización

### Herramientas de Desarrollo
- **Angular CLI 20.2.0**: Herramienta de línea de comandos
- **Jasmine & Karma**: Testing unitario
- **Prettier**: Formateo automático de código
- **angular-cli-ghpages**: Despliegue automático a GitHub Pages

## Estructura del Proyecto

```
tendencias-pro/
├── src/
│   ├── app/
│   │   ├── layout/
│   │   │   ├── sidebar/          # Barra lateral de navegación
│   │   │   │   ├── sidebar.ts
│   │   │   │   ├── sidebar.html
│   │   │   │   └── sidebar.scss
│   │   │   └── topbar/           # Barra superior
│   │   │       ├── topbar.ts
│   │   │       ├── topbar.html
│   │   │       └── topbar.scss
│   │   ├── service/
│   │   │   ├── data.service.ts   # Servicio de datos principal
│   │   │   └── http-general.service.ts  # Servicio HTTP genérico
│   │   ├── app.ts                # Componente principal
│   │   ├── app.html              # Template del dashboard
│   │   ├── app.scss              # Estilos globales
│   │   └── app.config.ts         # Configuración de la app
│   ├── assets/
│   │   ├── environment/
│   │   │   └── environment.ts    # Variables de entorno
│   │   └── models/
│   │       ├── juego-model.ts    # Interfaces y modelos de datos
│   │       ├── jugador-model.ts
│   │       └── historicoprecios-model.ts
│   ├── main.ts                   # Punto de entrada
│   ├── index.html
│   └── styles.scss
├── angular.json                  # Configuración de Angular
├── package.json
├── tsconfig.json
└── README.md
```

## Instalación y Configuración

### Prerequisitos

- Node.js (v18 o superior)
- npm (v9 o superior)
- Angular CLI (v20 o superior)

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/BrayanYate/tendencias-final.git
   cd tendencias-final
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar el proxy (opcional para desarrollo)**
   El proyecto incluye un `proxy.conf.json` para desarrollo local

4. **Ejecutar en modo desarrollo**
   ```bash
   npm start
   ```
   La aplicación estará disponible en `http://localhost:4200`

##  Scripts Disponibles

```bash
# Iniciar servidor de desarrollo con proxy
npm start

# Compilar para producción
npm run build

# Ejecutar tests unitarios
npm test

# Compilar en modo watch
npm run watch

# Desplegar a GitHub Pages
npm run deploy
```

##  API y Servicios

### Endpoints Consumidos

La aplicación consume los siguientes endpoints de la API:

```typescript
Base URL: https://front-tendencias-5rnj.vercel.app/api/stats/

GET /correlacion-metacritic-reviews  // Correlación entre Metacritic y reseñas
GET /juegos-por-ano                  // Juegos publicados por año y género
GET /top-jugados                     // Top juegos más jugados
GET /generos                         // Distribución de géneros
GET /top-metacritics                 // Top juegos por calificación Metacritic
```

### Modelos de Datos

```typescript
// Juego completo
interface Juego {
  appid: number;
  nombre: string;
  metacritic: number;
  price: number;
  generos: string;
  plataformas: string;
  reseñas_positivas: number;
  fecha_salida: string;
}

// Top juegos más jugados
interface TopJugados {
  appid: number;
  nombre: string;
  jugadores: string;
}

// Género y popularidad
interface Genero {
  genero: string;
  total: number;
  porcentaje: number;
}

// Top Metacritic
interface TopMetacritic {
  appid: number;
  nombre: string;
  metacritic: number;
  generos: string;
}
```

## Características de Diseño

- **Responsive Design**: Adaptable a diferentes tamaños de pantalla
- **Sidebar Colapsable**: Maximiza el espacio de visualización
- **Grid Layout**: Organización eficiente de las tarjetas de datos
- **Gráficos Interactivos**: Tooltips y animaciones en los charts
- **Esquema de Colores**: Paleta profesional y accesible

##  Arquitectura de Componentes

### Componente Principal (App)
- Gestiona el estado del sidebar
- Coordina la comunicación entre componentes
- Maneja la obtención y procesamiento de datos

### Servicios
- **DataService**: Abstrae las llamadas a la API
- **HttpGeneralService**: Manejo centralizado de peticiones HTTP

### Layout Components
- **Sidebar**: Navegación lateral con opciones de menú
- **Topbar**: Barra superior con control de sidebar y título

## 🔧 Configuración de Despliegue

El proyecto está configurado para despliegue automático en GitHub Pages:

```json
"deploy": "ng build --configuration production --base-href /tendencias-final/ && npx angular-cli-ghpages --dir=dist/tendencias-pro/browser"
```

### Proceso de Despliegue

1. Compila el proyecto en modo producción
2. Configura el base-href para GitHub Pages
3. Despliega automáticamente a la rama `gh-pages`
4. Los cambios se reflejan en pocos minutos


##  Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.


## Características Destacadas

- ✅ **Arquitectura Standalone**: Componentes independientes de Angular 20
- ✅ **Signals de Angular**: Gestión reactiva moderna del estado
- ✅ **Inyección de Dependencias**: Servicios modulares y reutilizables
- ✅ **TypeScript Strict Mode**: Código robusto y type-safe
- ✅ **Lazy Loading**: Optimización de carga de módulos
- ✅ **CI/CD**: Despliegue automático a GitHub Pages

