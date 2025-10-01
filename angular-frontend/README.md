# U-Serenity Frontend

Frontend de Angular para la plataforma de salud mental U-Serenity.

## Requisitos

- Node.js 18+
- Angular CLI 17+

## Instalación

1. Instalar dependencias:
\`\`\`bash
npm install
\`\`\`

2. Instalar Angular CLI globalmente:
\`\`\`bash
npm install -g @angular/cli
\`\`\`

## Desarrollo

Ejecutar servidor de desarrollo:
\`\`\`bash
ng serve
\`\`\`

La aplicación estará disponible en `http://localhost:4200`

## Build

Construir para producción:
\`\`\`bash
ng build --configuration production
\`\`\`

## Estructura del Proyecto

\`\`\`
src/
├── app/
│   ├── components/
│   │   ├── auth/           # Login, registro, verificación
│   │   ├── patient/        # Dashboard y funciones de paciente
│   │   ├── professional/   # Dashboard y funciones de profesional
│   │   ├── admin/          # Panel de administración
│   │   └── shared/         # Componentes compartidos
│   ├── guards/             # Guards de autenticación y roles
│   ├── interceptors/       # Interceptor JWT
│   ├── models/             # Interfaces TypeScript
│   ├── services/           # Servicios para API calls
│   └── app.routes.ts       # Configuración de rutas
└── styles.css              # Estilos globales
\`\`\`

## Características

- Autenticación JWT
- Guards para protección de rutas por rol
- Lazy loading de componentes
- Diseño responsive con Tailwind CSS
- Interceptor HTTP para tokens
- Gestión de estado con RxJS

## Roles de Usuario

- **Paciente**: Registro de emociones, encuestas PHQ-9, gestión de citas, chat
- **Profesional**: Dashboard de pacientes, gestión de citas, alertas, chat
- **Administrador**: Gestión de usuarios, verificación de profesionales
