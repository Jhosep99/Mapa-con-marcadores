# Markers App

Aplicación web para la gestión de marcadores geográficos sobre un mapa interactivo, 
desarrollada con **Angular (frontend)** y **Spring Boot (backend)**, con persistencia 
de datos y comunicación vía API REST.

---

# Arquitectura del proyecto

El proyecto está dividido en dos partes independientes:

```
Prueba Entrevista/
│
├── backend/
│   └── markers-backend/     # API REST con Spring Boot
│
├── frontend/
│   └── markers-frontend/    # Aplicación Angular + Leaflet
│
├── screenshots/             # Capturas del funcionamiento del proyecto
└── README.md                # Documentación del proyecto
```

Esta separación permite escalabilidad, mantenimiento independiente y despliegue desacoplado frontend/backend

---

## Tecnologías utilizadas

### Backend
- Java 17+
- Spring Boot
- Spring Web
- Spring Data JPA
- H2
- Maven

### Frontend
- Angular (standalone components)
- Angular Material
- Leaflet
- OpenStreetMap
- TypeScript

---

## Backend – Spring Boot

### Estructura

```
markers-backend/
├── src/main/java/com/example/markersbackend/
│   ├── controller/
│   ├── model/
│   ├── repository/
│   └── MarkersBackendApplication.java
│
├── src/main/resources/
│   ├── application.properties
│
└── pom.xml
```

### Ejecución

```bash
cd backend/markers-backend
./mvnw spring-boot:run
```

La API queda disponible en:
```
http://localhost:8080/api/markers
```

---

## Frontend – Angular

### Estructura

```
markers-frontend/
├── src/app/
│   ├── components/
│   │   ├── marker-dialog/
│   │   └── confirm-dialog/
│   ├── services/
│   ├── models/
│   ├── app.component.html
│   ├── app.component.css
│   └── app.component.ts
│
├── angular.json
└── package.json
```

### Ejecución

```bash
cd frontend/markers-frontend
ng serve
```

Aplicación disponible en:
```
http://localhost:4200
```

---

## Funcionalidades

- Visualización de mapa interactivo (Leaflet)
- Agregar marcadores con nombre
- Edición de marcadores
- Eliminación de marcador con confirmación
- Comunicación REST con backend

---

## Pruebas

- Pruebas manuales desde navegador
- Validación de endpoints con navegador/Postman

---
