# Frontend App - Angular 21

Aplicación frontend moderna construida con **Angular 21** que implementa una solución de gestión bancaria con módulos para clientes, cuentas, movimientos y reportes.

## 📋 Tabla de Contenidos

- [Características](#características)
- [Arquitectura](#arquitectura)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Instalación](#instalación)
- [Desarrollo](#desarrollo)
- [Testing](#testing)
- [Docker](#docker)
- [Comandos Disponibles](#comandos-disponibles)

---

## ✨ Características

- ✅ **Angular 21** - Framework moderno con Change Detection Zoneless
- ✅ **Standalone Components** - Componentes independientes sin módulos
- ✅ **Routing Modular** - Rutas organizadas por features
- ✅ **Formularios Reactivos** - Validaciones y control de estado
- ✅ **HttpClient** - Comunicación con API backend
- ✅ **Testing Completo** - Jasmine/Karma y Vitest
- ✅ **Docker** - Containerización con Nginx para producción
- ✅ **Responsive Design** - Diseño adaptable con CSS puro

---

## 🏗️ Arquitectura

```
┌─────────────────────────────────────────────────────────────┐
│                    ANGULAR 21 APPLICATION                   │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────────┐  ┌──────────────────────────────────┐ │
│  │   App Component  │  │      App Routes                  │ │
│  │   (Root)         │  │  - /clientes   (Customers)      │ │
│  └────────┬─────────┘  │  - /cuentas    (Accounts)       │ │
│           │            │  - /movimientos (Movements)     │ │
│           │            │  - /reportes   (Reports)        │ │
│           │            └──────────────────────────────────┘ │
│           │                                                   │
│  ┌────────▼──────────────────────────────────────────────┐  │
│  │              LAYOUT (Top-Menu + Sidebar)              │  │
│  └──────────────────────────────────────────────────────┘  │
│           │           │          │          │               │
│  ┌────────▼──┐ ┌─────▼────┐ ┌───▼─────┐ ┌──▼──────────┐   │
│  │ Customers  │ │ Accounts │ │Movement │ │  Reports   │   │
│  │ Feature    │ │ Feature  │ │ Feature │ │  Feature   │   │
│  └────────────┘ └──────────┘ └─────────┘ └────────────┘   │
│           │           │          │          │               │
│  ┌────────▼──────────────────────────────────────────────┐  │
│  │      CORE SERVICES (Servicios de Negocio)            │  │
│  │  - AccountService                                      │  │
│  │  - CustomerService                                     │  │
│  │  - MovementService                                     │  │
│  │  - ReportService                                       │  │
│  │  - ErrorHandlerService                                │  │
│  └──────────────────────────────────────────────────────┘  │
│           │                                                   │
│  ┌────────▼──────────────────────────────────────────────┐  │
│  │    SHARED COMPONENTS & PIPES                           │  │
│  │  - Notification Component                              │  │
│  │  - SafeUrlPipe                                         │  │
│  └──────────────────────────────────────────────────────┘  │
│           │                                                   │
│  ┌────────▼──────────────────────────────────────────────┐  │
│  │         HTTP CLIENT & API INTEGRATION                 │  │
│  │  (Comunicación con Backend)                            │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

### Principios Arquitectónicos

1. **Separation of Concerns** - Cada carpeta tiene una responsabilidad clara
2. **Feature-Based Structure** - Módulos organizados por funcionalidad
3. **Core Services** - Lógica de negocio centralizada
4. **Shared Utilities** - Componentes y pipes reutilizables
5. **Lazy Loading Ready** - Estructura lista para carga perezosa

---

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── app.ts                          # Componente raíz
│   ├── app.routes.ts                   # Configuración de rutas
│   ├── app.config.ts                   # Configuración de Angular
│   ├── app.css                         # Estilos globales
│   ├── app.html                        # Template raíz
│   │
│   ├── core/                           # 🔧 SERVICIOS Y MODELOS
│   │   ├── models/
│   │   │   ├── account.model.ts        # Interfaz Account
│   │   │   ├── customer.model.ts       # Interfaz Customer
│   │   │   ├── movement.model.ts       # Interfaz Movement
│   │   │   └── report.model.ts         # Interfaz Report
│   │   │
│   │   └── services/
│   │       ├── account.service.ts                    # Lógica de cuentas
│   │       ├── customer.service.ts                   # Lógica de clientes
│   │       ├── customer-search.service.ts            # Búsqueda de clientes
│   │       ├── movement.service.ts                   # Lógica de movimientos
│   │       ├── report.service.ts                     # Lógica de reportes
│   │       ├── error-handler.service.ts              # Manejo de errores
│   │       ├── *.spec.ts                             # Tests unitarios
│   │       └── [más servicios...]
│   │
│   ├── features/                       # 📦 MÓDULOS FUNCIONALES
│   │
│   ├── customer/                       # Gestión de Clientes
│   │   ├── customer.ts                 # Componente principal
│   │   ├── customer.html               # Template
│   │   ├── customer.css                # Estilos
│   │   └── components/
│   │       ├── customer-table/         # Tabla de clientes
│   │       ├── customer-form/          # Formulario de clientes
│   │       ├── confirm-modal/          # Modal de confirmación
│   │       ├── pagination/             # Componente de paginación
│   │       ├── gender-select/          # Selector de género
│   │       └── form-field/             # Campo de formulario reutilizable
│   │
│   ├── account/                        # Gestión de Cuentas
│   │   ├── account.ts                  # Componente principal
│   │   ├── account.html                # Template
│   │   ├── account.css                 # Estilos
│   │   └── components/
│   │       ├── account-table/          # Tabla de cuentas
│   │       ├── account-form/           # Formulario de cuentas
│   │       ├── customer-search/        # Búsqueda de cliente
│   │       ├── account-type-select/    # Selector de tipo
│   │       └── balance-input/          # Input de balance
│   │
│   ├── movement/                       # Gestión de Movimientos
│   │   ├── movement.ts                 # Componente principal
│   │   ├── movement.html               # Template
│   │   ├── movement.css                # Estilos
│   │   └── components/
│   │       ├── movement-table/         # Tabla de movimientos
│   │       └── movement-form/          # Formulario de movimientos
│   │
│   ├── report/                         # Visualización de Reportes
│   │   ├── report.ts                   # Componente principal
│   │   ├── report.html                 # Template
│   │   ├── report.css                  # Estilos
│   │   └── components/
│   │       ├── json-viewer/            # Visor de JSON
│   │       └── pdf-viewer/             # Visor de PDF
│   │
│   ├── layout/                         # 🎨 COMPONENTES DE LAYOUT
│   │   ├── top-menu/                   # Barra superior
│   │   │   ├── top-menu.ts
│   │   │   ├── top-menu.html
│   │   │   └── top-menu.css
│   │   │
│   │   └── sidebar/                    # Barra lateral
│   │       ├── sidebar.ts
│   │       ├── sidebar.html
│   │       └── sidebar.css
│   │
│   └── shared/                         # 🔄 COMPONENTES COMPARTIDOS
│       ├── components/
│       │   └── notification/           # Notificaciones globales
│       │       ├── notification.ts
│       │       ├── notification.html
│       │       └── notification.css
│       │
│       └── pipes/
│           └── safe-url.pipe.ts        # Pipe para URLs seguras
│
├── environments/                       # ⚙️ CONFIGURACIÓN
│   ├── environment.ts                  # Desarrollo
│   └── environment.prod.ts             # Producción
│
├── index.html                          # HTML principal
├── main.ts                             # Punto de entrada
├── styles.css                          # Estilos globales
└── test-setup.ts                       # Configuración de tests
```

---

## 🚀 Instalación

### Requisitos Previos

- **Node.js**: v20.x o superior
- **npm**: v11.x o superior
- **Docker & Docker Compose** (opcional, para containerización)

### Pasos

1. **Clonar o navegar al proyecto:**
   ```bash
   cd "c:\Users\GedersonGuzman\Desktop\Full Stack Test - Devsu\frontend-app"
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Verificar instalación:**
   ```bash
   ng version
   ```

---

## 💻 Desarrollo

### Iniciar Servidor de Desarrollo

```bash
ng serve
```

La aplicación estará disponible en: **http://localhost:4200**

El servidor se recargará automáticamente cuando hagas cambios en los archivos.

### Compilar para Producción

```bash
npm run build
```

Los archivos compilados estarán en la carpeta `dist/frontend-app/browser`.

### Modo Watch (Compilación en Tiempo Real)

```bash
npm run watch
```

---

## 🧪 Testing

### Ejecutar Todos los Tests

```bash
npm test
```

Esto ejecutará los tests utilizando **Jasmine** y **Karma**.

### Tests Disponibles

- **`src/app/core/services/**/*.spec.ts`** - Tests de servicios
- **`src/app/features/**/*.spec.ts`** - Tests de componentes
- **`src/app/shared/**/*.spec.ts`** - Tests de componentes compartidos

### Archivos de Test

Los tests se encuentran al lado de los archivos correspondientes con extensión `.spec.ts`:

| Archivo | Test |
|---------|------|
| `customer.service.ts` | `customer.service.spec.ts` |
| `customer-table.ts` | `customer-table.spec.ts` |
| `confirm-modal.ts` | `confirm-modal.spec.ts` |
| `pagination.ts` | `pagination.spec.ts` |
| `account-table.ts` | `account-table.spec.ts` |

### Cobertura de Tests

```bash
ng test --code-coverage
```

Los reportes de cobertura se generarán en la carpeta `coverage/`.

---

## 🐳 Docker & Docker Compose

### Estructura Docker

```dockerfile
# BUILD STAGE: Compila la aplicación Angular
FROM node:22-alpine AS builder
  → npm ci (instala dependencias)
  → ng build --configuration=production (compila)

# PRODUCTION STAGE: Sirve con Nginx
FROM nginx:alpine
  → Copia archivos compilados a /usr/share/nginx/html
  → Configura Nginx con nginx.conf
  → Expone puerto 80
```

### ⭐ Ejecutar con Docker Compose

**Comando para ejecutar la aplicación con Docker:**

```bash
docker-compose up --build
```

**Opciones útiles:**

- `--build` - Reconstruye la imagen
- `-d` - Modo detached (background)
- `--remove-orphans` - Elimina contenedores huérfanos

```bash
# Ejecutar en background
docker-compose up -d --build

# Ver logs
docker-compose logs -f frontend-app

# Detener la aplicación
docker-compose down
```

**Acceso a la Aplicación:**

La aplicación estará disponible en: **http://localhost:4200**

### Verificar Contenedor en Ejecución

```bash
docker ps
```

Deberías ver:
```
CONTAINER ID   IMAGE           STATUS          PORTS
xxx            frontend-app    Up X minutes    0.0.0.0:4200->80/tcp
```

### Troubleshooting Docker

| Problema | Solución |
|----------|----------|
| Puerto 4200 en uso | Cambiar puerto en `docker-compose.yml` |
| Lentitud en build | Usar cache: `docker-compose up --build` |
| Cambios no reflejados | Reconstruir: `docker-compose up --build` |

---

## 📝 Comandos Disponibles

| Comando | Descripción |
|---------|------------|
| `npm start` | 🚀 Inicia servidor de desarrollo (puerto 4200) |
| `npm run build` | 📦 Compila para producción |
| `npm run watch` | 👀 Compila en tiempo real |
| `npm test` | 🧪 Ejecuta tests (Jasmine/Karma) |
| `ng generate component name` | ➕ Genera nuevo componente |
| `ng generate service name` | ➕ Genera nuevo servicio |
| `docker-compose up --build` | 🐳 Ejecuta con Docker |
| `docker-compose down` | 🐳 Detiene contenedores |

---

## 🔧 Configuración

### Angular Config (`src/app/app.config.ts`)

```typescript
- provideZonelessChangeDetection()  // Sin Zone.js (mejor rendimiento)
- provideRouter(routes)              // Sistema de rutas
- provideHttpClient()                // Cliente HTTP para APIs
```

### Rutas (`src/app/app.routes.ts`)

```typescript
- /clientes   → Gestión de Clientes
- /cuentas    → Gestión de Cuentas
- /movimientos → Gestión de Movimientos
- /reportes   → Visualización de Reportes
- /           → Redirige a /clientes (default)
```

---

## 📐 Convenciones de Desarrollo

### Nombrado de Archivos

- **Componentes**: `nombre.ts`, `nombre.html`, `nombre.css`
- **Servicios**: `nombre.service.ts`
- **Modelos**: `nombre.model.ts`
- **Tests**: `nombre.spec.ts`
- **Pipes**: `nombre.pipe.ts`

### Estructura de Componentes

```typescript
// Imports
// Interfaz (si aplica)
// Decorador @Component
// Clase export
// Lógica

@Component({
  selector: 'app-nombre',
  templateUrl: './nombre.html',
  styleUrls: ['./nombre.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, ...]
})
export class NombreComponent {
  // Propiedades
  // Constructor
  // Métodos
}
```

### Estructura de Servicios

```typescript
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class NombreService {
  constructor(private http: HttpClient) {}
  
  // Métodos del servicio
}
```

---

## 🤝 Contribuciones

Al contribuir al proyecto, sigue estas prácticas:

1. ✅ Mantén la estructura de carpetas existente
2. ✅ Crea tests para nuevos componentes/servicios
3. ✅ Usa componentes standalone
4. ✅ Sigue las convenciones de nombrado
5. ✅ Comenta código complejo
6. ✅ Verifica que pasen todos los tests: `npm test`

---

## 📚 Recursos

- [Documentación Angular 21](https://angular.io)
- [Jasmine Testing](https://jasmine.github.io/)
- [Karma Test Runner](https://karma-runner.github.io/)
- [Docker Documentation](https://docs.docker.com/)
- [Nginx Documentation](https://nginx.org/)

---

## 📄 Licencia

Este proyecto es parte del ejercicio de Devsu.

---

**Última actualización**: Abril 2026
