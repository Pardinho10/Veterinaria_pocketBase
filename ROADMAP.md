# 🚀 ROADMAP: Sistema Veterinaria FullStack (DRF + React)
**Objetivo:** Migrar de un prototipo de PocketBase a una aplicación profesional funcional.
**Tiempo estimado:** 24 Horas.
**Stack:** Django Rest Framework | React | Bootstrap 5 | SQLite/PostgreSQL.

---

## 🛠️ Fase 1: Backend Core & Modelado (Horas 0 - 6)
*Enfoque: Establecer la base de datos y la estructura de API.*

- [ ] **Configuración Inicial**
    - [ ] Instalación de Django, DRF, `django-cors-headers` y `djangorestframework-simplejwt`.
    - [ ] Configuración de `settings.py` (CORS, REST_FRAMEWORK, JWT).
    - [ ] Creación de la App principal `api` o `core`.
- [ ] **Implementación de Modelos (POO $\rightarrow$ Django ORM)**
    - [ ] Modelo `Persona` (Abstracto) $\rightarrow$ `Dueno`, `Veterinario`.
    - [ ] Modelo `Animal` (Abstracto) $\rightarrow$ `Perro`, `Gato`, `Ave`, `Exotico`.
    - [ ] Modelo `Cita` (Relacionando Veterinario, Animal y Fecha).
    - [ ] Migraciones iniciales y creación de Superusuario.
- [ ] **Serializadores (DRF)**
    - [ ] Crear `PersonaSerializer`, `AnimalSerializer`, `CitaSerializer`.
    - [ ] Implementar serializadores anidados para ver el Dueño al consultar un Animal.

---

## ⚡ Fase 2: Lógica de Negocio y Endpoints (Horas 6 - 12)
*Enfoque: Hacer que la API sea completamente operativa.*

- [ ] **Desarrollo de ViewSets**
    - [ ] CRUD completo para Dueños y Veterinarios.
    - [ ] CRUD completo para Animales (filtrado por especie).
    - [ ] Gestión de Citas (Lógica para evitar solapamientos de horarios).
- [ ] **Rutas y Seguridad**
    - [ ] Configuración de `urls.py` con `DefaultRouter`.
    - [ ] Implementación de permisos (`IsAuthenticated`, `IsAdminUser`).
    - [ ] Endpoints de Autenticación (Login/Refresh Token con JWT).
- [ ] **Pruebas de API**
    - [ ] Validación de todos los endpoints mediante Postman o Insomnia.
    - [ ] Verificación de validaciones de datos (campos obligatorios, formatos).

---

## 🎨 Fase 3: Frontend - Estructura y UI (Horas 12 - 18)
*Enfoque: Crear una interfaz limpia y responsiva con Bootstrap 5.*

- [ ] **Setup de React**
    - [ ] Creación del proyecto con Vite.
    - [ ] Instalación de `axios`, `react-router-dom` y Bootstrap 5 (vía CDN o npm).
    - [ ] Configuración de la carpeta de servicios para llamadas a la API.
- [ ] **Componentes Base (Bootstrap 5)**
    - [ ] Navbar responsiva y Sidebar de navegación.
    - [ ] Layout general con contenedores y Grid de Bootstrap.
    - [ ] Componentes reutilizables: `CustomTable`, `CustomForm`, `Alert`.
- [ ] **Desarrollo de Vistas (Pages)**
    - [ ] Dashboard: Resumen de citas del día.
    - [ ] Módulo de Dueños y Animales (Listado y Formulario de registro).
    - [ ] Módulo de Citas: Calendario o lista de gestión.

---

## 🔗 Fase 4: Integración, Estado y Pulido (Horas 18 - 24)
*Enfoque: Conectar el front con el back y asegurar la experiencia de usuario.*

- [ ] **Conexión API $\rightarrow$ React**
    - [ ] Implementación de Interceptores de Axios para enviar el Token JWT.
    - [ ] Manejo de estado global (Context API o Hooks) para el usuario autenticado.
    - [ ] Gestión de carga (Spinners) y errores (Toasts de Bootstrap).
- [ ] **Flujo de Autenticación**
    - [ ] Pantalla de Login.
    - [ ] Protección de rutas privadas en el Frontend.
    - [ ] Logout y limpieza de LocalStorage.
- [ ] **QA y Entrega Final**
    - [ ] Pruebas de flujo completo: Registro Dueño $\rightarrow$ Registro Animal $\rightarrow$ Agendar Cita.
    - [ ] Optimización de estilos finales.
    - [ ] Documentación básica de despliegue.

---

## 🚀 Definiciones Técnicas Rápidas
| Componente | Tecnología | Propósito |
| :--- | :--- | :--- |
| **API** | Django Rest Framework | Lógica de negocio, Validación y ORM |
| **Auth** | SimpleJWT | Tokens de acceso seguros y temporales |
| **Frontend** | React (Vite) | Interfaz reactiva y SPA |
| **Estilos** | Bootstrap 5 | Diseño responsivo y rápido |
| **Comunicación** | Axios | Consumo de REST API |
