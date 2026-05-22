# 🚀 Proyecto de Microservicios

## 📖 Descripción

Proyecto desarrollado utilizando una arquitectura basada en microservicios con Node.js, Express, MongoDB, Docker y Swagger.

El sistema se encuentra dividido en dos servicios independientes:

- 👤 User Service
- 📦 Order Service

Cada microservicio expone una API REST propia y documentada mediante Swagger.

Además, el microservicio Order Service se comunica con User Service mediante solicitudes HTTP utilizando Axios para validar la existencia de un usuario antes de registrar un pedido.

---

## 🛠 Tecnologías utilizadas

- Node.js
- Express
- MongoDB
- Docker
- Docker Compose
- Swagger OpenAPI

---

## 🏗 Arquitectura

```text
┌─────────────────────┐
│    User Service     │
│      Puerto 3001    │
└──────────┬──────────┘
           │
           │ REST API
           │
┌──────────▼──────────┐
│    Order Service    │
│      Puerto 3002    │
└─────────────────────┘
```

---

## 🔄 Comunicación entre microservicios

Los microservicios se comunican mediante una API REST utilizando solicitudes HTTP.

El microservicio Order Service consume la API del User Service mediante Axios para verificar que el usuario exista antes de registrar una orden.

Flujo de comunicación:

```text
Cliente
   │
   ▼
Order Service
   │
   │ GET /users/:id
   ▼
User Service
   │
   ▼
Respuesta JSON
   │
   ▼
Creación de la orden
```

Ejemplo de validación realizada en Order Service:

```js
const userResponse = await axios.get(
  `http://user-service:3001/users/${userId}`
);
```

Si el usuario existe, la orden es almacenada en MongoDB. En caso contrario, se devuelve un error indicando que el usuario no fue encontrado.

---

## 📂 Estructura del proyecto

```text
MICROSERVICIOS
│
├── docs
│   ├── swagger-order.png
│   └── swagger-user.png
│
├── order-service
│   ├── src
│   │   ├── controllers
│   │   ├── models
│   │   ├── routes
│   │   └── index.js
│   ├── Dockerfile
│   └── package.json
│
├── user-service
│   ├── src
│   │   ├── controllers
│   │   ├── models
│   │   ├── routes
│   │   └── index.js
│   ├── Dockerfile
│   └── package.json
│
├── docker-compose.yml
└── README.md
```
---

## ⚙ Instalación

Clonar repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

Ingresar al proyecto:

```bash
cd microservicios
```
Construir e iniciar los contenedores:

```bash
docker-compose up --build
```

Detener los servicios:

```bash
docker-compose down
```

---

## 🐳 Ejecución con Docker

Construir e iniciar contenedores:

```bash
docker-compose up --build
```

Detener servicios:

```bash
docker-compose down
```

---

## 📚 Documentación Swagger

### 👤 User Service

```
http://localhost:3001/api-docs
```

### 📦 Order Service

```
http://localhost:3002/api-docs
```

---

## 👤 Endpoints User Service

| Método | Endpoint |
|----------|----------|
| POST | /users |
| GET | /users |
| GET | /users/:id |
| PUT | /users/:id |
| DELETE | /users/:id |

---

## 📦 Endpoints Order Service

| Método | Endpoint |
|----------|----------|
| POST | /orders |
| GET | /orders |
| GET | /orders/:id |
| PUT | /orders/:id |
| DELETE | /orders/:id |

---

## 🧪 Pruebas realizadas

| Funcionalidad | Resultado |
|--------------|------------|
| Crear usuario | ✅ |
| Obtener usuarios | ✅ |
| Obtener usuario por ID | ✅ |
| Actualizar usuario | ✅ |
| Eliminar usuario | ✅ |
| Crear orden | ✅ |
| Obtener órdenes | ✅ |
| Obtener orden por ID | ✅ |
| Actualizar orden | ✅ |
| Eliminar orden | ✅ |

---

## 👨‍💻 Autor

Proyecto desarrollado para la materia Microservicios.

Alumno: Agostina Gauthier