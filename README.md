# 🎸 LuthierDesk — Panel de Gestión Operativa

**LuthierDesk** es un panel de administración interactivo desarrollado con **React**, **Vite**, **Bootstrap** y **Supabase** para talleres de luthiería. Permite gestionar el inventario de guitarras en tiempo real, dar seguimiento a órdenes de venta, administrar tickets de soporte y visualizar métricas clave del negocio desde una interfaz moderna, limpia y adaptable a dispositivos móviles.

---

## 🌐 Demo en Vivo

👉 **[Ver aplicación desplegada en GitHub Pages](https://sergarciap-dev.github.io/luthier-desk/)**

### Credenciales de demostración
* **Correo:** `admin@luthierdesk.com`
* **Contraseña:** `LuthierDemo2026`

---

## ✨ Características Principales

* **🔑 Autenticación y Sesión Persistente (`Login.jsx`):** Acceso seguro mediante **Supabase Auth**.
* **📊 Resumen y Métricas en Vivo (`StatsCards.jsx`):** Indicadores actualizados automáticamente (modelos de guitarras, unidades totales en stock y valor estimado del inventario en **USD**).
* **📋 Control de Inventario (`InventoryTable.jsx`):** CRUD completo con modales para agregar y editar guitarras, control de stock y renderizado de imágenes con respaldo automático en SVG.
* **📦 Órdenes de Venta (`OrdersTable.jsx`):** Seguimiento de pedidos con actualización de estado (*Pendiente* / *Completada*).
* **🎫 Tickets de Soporte (`TicketsTable.jsx`):** Gestión de casos con etiquetas diferenciadas por prioridad (*Alta*, *Media*, *Baja*) y acción de cierre de caso.
* **📱 Diseño Responsive (`Sidebar.jsx` & `luthier.css`):** Menú lateral adaptable que se apila en pantallas pequeñas, ocultamiento inteligente de columnas secundarias en móvil y tablas desplazables de forma fluida.

---

## 🛠️ Tecnologías Utilizadas

* **Frontend:** React, JavaScript (ES6+), HTML5, CSS3
* **UI / Estilos:** Bootstrap + hojas de estilo personalizadas (`index.css`, `luthier.css`)
* **Backend / BaaS:** Supabase (PostgreSQL & Supabase Auth)
* **Build Tool:** Vite
* **Despliegue:** GitHub Pages + GitHub Actions
* **Linter:** Oxlint

---

## 📦 Instalación y Configuración Local

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/sergarciap-dev/luthier-desk.git
   cd luthier-desk
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno:**
   Crea un archivo `.env.local` en la raíz del proyecto con tus credenciales de Supabase:
   ```env
   VITE_SUPABASE_URL=tu_url_de_supabase
   VITE_SUPABASE_ANON_KEY=tu_anon_key_de_supabase
   ```

4. **Ejecutar en desarrollo:**
   ```bash
   npm run dev
   ```

---

## 👤 Autor

Desarrollado por **Sergio García Puente** — *Ingeniero en Informática*
* **GitHub:** [@sergarciap-dev](https://github.com/sergarciap-dev)