# U-Serenity Backend

Backend API para la plataforma de salud mental U-Serenity construida con Spring Boot.

## Requisitos

- Java 17+
- Maven 3.6+
- PostgreSQL 14+

## Configuración

1. Crear base de datos PostgreSQL:
\`\`\`sql
CREATE DATABASE userenity_db;
\`\`\`

2. Configurar variables de entorno en `application.properties`:
   - Database credentials
   - JWT secret key
   - Email configuration (Gmail SMTP)

3. Instalar dependencias:
\`\`\`bash
mvn clean install
\`\`\`

4. Ejecutar aplicación:
\`\`\`bash
mvn spring-boot:run
\`\`\`

La API estará disponible en `http://localhost:8080`

## Endpoints Principales

### Autenticación
- POST `/api/auth/register` - Registro de usuario
- POST `/api/auth/login` - Inicio de sesión
- GET `/api/auth/verify?token=` - Verificación de email
- POST `/api/auth/forgot-password?email=` - Solicitar reset de contraseña
- POST `/api/auth/reset-password?token=&newPassword=` - Resetear contraseña

### Próximos endpoints (en desarrollo)
- Gestión de emociones
- Encuestas PHQ-9
- Citas
- Chat
- Recursos
- Administración

## Estructura del Proyecto

\`\`\`
src/main/java/com/userenity/
├── config/          # Configuración de seguridad
├── controller/      # Controladores REST
├── dto/            # Data Transfer Objects
├── model/          # Entidades JPA
├── repository/     # Repositorios JPA
├── security/       # JWT y autenticación
└── service/        # Lógica de negocio
\`\`\`

## Seguridad

- Autenticación JWT
- Contraseñas encriptadas con BCrypt
- Validación de contraseñas: mínimo 8 caracteres, mayúscula, número y carácter especial
- Verificación de email obligatoria
- CORS configurado para Angular (localhost:4200)

## Base de Datos

El esquema se genera automáticamente con Hibernate. Incluye tablas para:
- Usuarios (pacientes, profesionales, administradores)
- Registros emocionales
- Encuestas PHQ-9
- Citas
- Mensajes de chat
- Alertas
- Recursos educativos
