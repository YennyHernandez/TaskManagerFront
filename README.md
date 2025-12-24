# Task Manager Frontend

Una aplicación web de gestión de tareas construida con React, TypeScript y Vite. Permite a los usuarios autenticarse, crear, editar, eliminar y filtrar tareas, así como gestionar los estados de las tareas.

##  Características

### Autenticación
- Login seguro con JWT tokens
- Protección de rutas
- Persistencia de sesión en localStorage

### Gestión de Tareas
- Crear nuevas tareas con título, descripción y estado
- Editar tareas inline en la tabla
- Eliminar tareas con confirmación
- Visualización paginada de tareas
- Búsqueda por título
- Filtrado por estado, fecha de creación y rango de fechas
- Ordenamiento por ID

### Gestión de Estados
- Crear, editar y eliminar estados de tareas
- Estados personalizables para categorizar tareas

### Interfaz de Usuario
- Diseño responsivo con Tailwind CSS
- Tema moderno y limpio
- Navegación intuitiva con React Router
- Formularios con validación usando React Hook Form

##  Tecnologías Utilizadas

### Framework y Lenguaje
- **React 19** - Biblioteca para interfaces de usuario
- **TypeScript** - JavaScript con tipado estático
- **Vite** - Herramienta de construcción rápida

### Estilos y UI
- **Tailwind CSS** - Framework de CSS utilitario
- **React Hook Form** - Gestión de formularios

### Enrutamiento y Estado
- **React Router DOM** - Enrutamiento del lado cliente
- **Context API** - Gestión de estado global (autenticación)

### Autenticación
- **JWT Decode** - Decodificación de tokens JWT

### Desarrollo
- **ESLint** - Linting de código
- **TypeScript ESLint** - Reglas específicas para TypeScript

##  Arquitectura y Patrones

### Patrones SOLID Implementados
- **Single Responsibility Principle (SRP)**: Cada componente y servicio tiene una única responsabilidad
- **Open-Closed Principle (OCP)**: Interfaces permiten extensión sin modificación
- **Liskov Substitution Principle (LSP)**: Implementaciones pueden substituir interfaces
- **Interface Segregation Principle (ISP)**: Interfaces específicas y pequeñas
- **Dependency Inversion Principle (DIP)**: Dependencias de abstracciones, no concretions

### Arquitectura de Componentes
- **Componentes Pequeños y Reutilizables**: TaskRow, Pagination, TaskTableHeader
- **Separación de Responsabilidades**: Lógica de negocio en hooks personalizados
- **Custom Hooks**: useTasks, useTaskStates, useTaskEditing para lógica reutilizable

### Servicios y Abstracciones
- **Interfaces de Servicio**: ITaskService, IStateService, IAuthService
- **Inyección de Dependencias**: Servicios reciben dependencias a través del constructor
- **Abstracción HTTP**: HttpClient interface con implementación FetchHttpClient

## 📦 Instalación y Ejecución

### Prerrequisitos
- Node.js (versión 18 o superior)
- npm o yarn

### Instalación
```bash
# Clonar el repositorio
git clone <url-del-repositorio>
cd taskmanager

# Instalar dependencias
npm install
```

### Ejecución en Desarrollo
```bash
npm run dev
```
La aplicación estará disponible en `http://localhost:5173`

### Construcción para Producción
```bash
npm run build
```

### Vista Previa de Producción
```bash
npm run preview
```

### Linting
```bash
npm run lint
```

## Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── TaskTable.tsx    # Tabla principal de tareas
│   ├── TaskRow.tsx      # Fila individual de tarea
│   ├── TaskTableHeader.tsx # Cabecera de tabla con ordenamiento
│   ├── Pagination.tsx   # Componente de paginación
│   └── StateTable.tsx   # Tabla de estados
├── context/             # Context API para estado global
│   └── AuthContext.tsx  # Contexto de autenticación
├── hooks/               # Custom hooks para lógica de negocio
│   ├── useTasks.ts      # Hook para gestión de tareas
│   ├── useTaskStates.ts # Hook para estados de tareas
│   └── useTaskEditing.ts # Hook para edición inline
├── pages/               # Páginas principales
│   ├── Login.tsx        # Página de login
│   ├── Dashboard.tsx    # Layout del dashboard
│   ├── TasksPage.tsx    # Gestión de tareas
│   └── StatesPage.tsx   # Gestión de estados
├── routes/              # Componentes de rutas
│   └── ProtectedRoute.tsx # Ruta protegida
├── services/            # Servicios para API
│   ├── taskService.ts   # Servicio de tareas
│   ├── stateService.ts  # Servicio de estados
│   ├── loginService.ts  # Servicio de autenticación
│   └── interfaces.ts    # Interfaces de servicios
├── types/               # Definiciones de tipos TypeScript
│   └── TaskTypes.ts     # Tipos de tareas y estados
├── utils/               # Utilidades
│   ├── HttpClient.ts    # Cliente HTTP abstracto
│   ├── TokenDecoder.ts  # Decodificador de tokens
│   └── fetchHelper.jsx  # Helper para fetch (legacy)
└── App.tsx              # Componente principal
```

## Configuración

### Variables de Entorno
La aplicación se conecta a una API backend en `https://localhost:7147`. Para cambiar la URL base, modifica las URLs en los archivos de servicios.

### ESLint
El proyecto incluye configuración de ESLint para mantener la calidad del código. Para reglas más estrictas, consulta la sección "Expanding the ESLint configuration" más abajo.

## Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

