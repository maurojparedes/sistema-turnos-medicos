# Sistema de Turnos Médicos

**Materia:** Programación II

**Alumno:** Mauro Paredes

**Profesor:** Santiago Henn

**Institución:** Instituto Superior Santo Domingo

---

## Descripción

API REST desarrollada con Node.js, Express y MongoDB Atlas para la gestión de turnos médicos.

El sistema permite:

* Registrar usuarios.
* Iniciar sesión mediante JWT.
* Gestionar roles (admin y paciente).
* Crear turnos médicos.
* Consultar historial de turnos.
* Confirmar y cancelar turnos.
* Filtrar turnos por especialidad y profesional.
* Proteger rutas mediante autenticación y autorización.

---

## Tecnologías utilizadas

| Tecnología    | Uso                     |
| ------------- | ----------------------- |
| Node.js       | Entorno de ejecución    |
| Express       | Framework para API REST |
| MongoDB Atlas | Base de datos           |
| Mongoose      | ODM para MongoDB        |
| bcryptjs      | Hash de contraseñas     |
| jsonwebtoken  | Autenticación JWT       |
| dotenv        | Variables de entorno    |
| Jest          | Testing                 |
| Supertest     | Testing de endpoints    |

---

## Instalación

### 1. Clonar repositorio

```bash
git clone <url-del-repositorio>
cd sistema-turnos-medicos
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Crear archivo `.env`

```env
PORT=3000
MONGO_URI=tu_cadena_de_conexion_mongodb
JWT_SECRET=mi_clave_secreta_p2
```

### 4. Ejecutar proyecto

Modo desarrollo:

```bash
npm run dev
```

Modo producción:

```bash
npm start
```

### 5. Ejecutar tests

```bash
npm test
```

---

## Estructura del proyecto

```text
src/
├── config/
│   └── db.js
│
├── controllers/
│   ├── authController.js
│   ├── appointmentController.js
│   └── healthController.js
│
├── middlewares/
│   ├── authMiddleware.js
│   └── roleMiddleware.js
│
├── models/
│   ├── User.js
│   └── Appointment.js
│
├── routes/
│   ├── authRoutes.js
│   ├── appointmentRoutes.js
│   └── healthRoutes.js

tests/
└── health.test.js

```

---

## Roles

### Administrador

Puede:

* Ver todos los usuarios.
* Ver todos los turnos.
* Confirmar turnos.
* Cancelar turnos.

### Paciente

Puede:

* Registrarse.
* Iniciar sesión.
* Crear turnos.
* Consultar historial de turnos.

---

## Endpoints

### Estado de la API

| Método | Ruta        |
| ------ | ----------- |
| GET    | /api/health |
| GET    | /api/info   |

---

### Autenticación

| Método | Ruta               |
| ------ | ------------------ |
| POST   | /api/auth/register |
| POST   | /api/auth/login    |
| GET    | /api/auth/users    |

---

### Turnos

| Método | Ruta                                              |
| ------ | ------------------------------------------------- |
| POST   | /api/appointments                                 |
| GET    | /api/appointments                                 |
| GET    | /api/admin/appointments                           |
| PUT    | /api/appointments/:id/confirm                     |
| PUT    | /api/appointments/:id/cancel                      |
| GET    | /api/appointments/filter?especialidad=Cardiologia |
| GET    | /api/appointments/filter?profesional=Dr. Garcia   |

---

## Seguridad implementada

* Hash de contraseñas con bcryptjs.
* Autenticación mediante JWT.
* Middleware de autenticación.
* Middleware de autorización por roles.
* Protección de rutas privadas.

---

## Funcionalidades implementadas

* Registro de usuarios.
* Login con JWT.
* Gestión de roles.
* Creación de turnos.
* Consulta de historial.
* Confirmación de turnos.
* Cancelación de turnos.
* Filtros por especialidad.
* Filtros por profesional.
* Persistencia de datos en MongoDB Atlas.

---

## Pruebas

Se implementaron pruebas automáticas utilizando Jest y Supertest para verificar el correcto funcionamiento de los endpoints de la API.

### Test implementado

| Archivo              | Descripción                                                                                                           |
| -------------------- | --------------------------------------------------------------------------------------------------------------------- |
| tests/health.test.js | Verifica que el endpoint GET /api/health responda correctamente con estado 200 y mensaje de funcionamiento de la API. |

### Ejecutar pruebas

```bash
npm test
```

Resultado esperado:

```text
PASS tests/health.test.js
Tests: 1 passed
```

---

## Autor

Mauro Paredes

