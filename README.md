# E-Commerce en React con Firestore

Este proyecto es un **e-commerce desarrollado en React** que utiliza
**Firebase Firestore** como base de datos principal para la gestión de
productos y órdenes. Está diseñado con un enfoque modular, priorizando
la separación entre lógica y presentación, así como la experiencia de
usuario fluida gracias al uso de librerías modernas.

------------------------------------------------------------------------

## Descripción del Proyecto

La aplicación permite a los usuarios navegar por un catálogo de
productos, aplicar filtros de visualización, revisar detalles
individuales y completar órdenes de compra. Todo el flujo de datos y la
lógica de negocio se maneja de manera eficiente para garantizar
simplicidad en el desarrollo y una experiencia de usuario clara.

### Características principales

-   **Gestión de productos y órdenes en Firestore**:\
    Los productos y órdenes se almacenan en Firebase Firestore,
    permitiendo consultas rápidas y seguras.

-   **Carrito de compras en localStorage**:\
    El carrito se maneja de forma virtual en el navegador, manteniendo
    su persistencia en `localStorage` hasta que el usuario confirma la
    compra. En ese momento, se genera una orden en Firestore.

-   **Ruteo dinámico con React Router**:\
    Se utiliza `useParams` para filtrar productos por categorías o
    identificadores, facilitando la navegación entre distintas vistas.

-   **Visualización de detalle de producto**:\
    Cada producto cuenta con una página de detalle donde se muestran
    características completas y la opción de añadir al carrito.

-   **Contexto global**:\
    El estado del carrito y la lógica de creación de órdenes se manejan
    en un **Context API global**, lo que permite compartir la
    información en toda la aplicación sin necesidad de prop drilling.

-   **Notificaciones con Toastify**:\
    Los usuarios reciben mensajes de estado (como confirmaciones,
    errores o avisos) mediante la librería `react-toastify`, mejorando
    la experiencia interactiva.

-   **Formularios con React Hook Form**:\
    El ingreso de datos del comprador se gestiona con `react-hook-form`,
    brindando validaciones sencillas y una mejor experiencia en la
    captura de datos.

-   **Patrón contenedor y componentes presentacionales (dumb
    components)**:\
    La aplicación está estructurada para mantener la lógica en
    componentes contenedores y el renderizado en componentes
    presentacionales. Esto reduce el acoplamiento, facilita la
    reutilización y mejora la mantenibilidad.

------------------------------------------------------------------------

## Flujo de Usuario

1.  El usuario accede al catálogo de productos.\
2.  Puede navegar entre categorías o aplicar filtros usando las rutas
    dinámicas.\
3.  Al seleccionar un producto, accede a la página de detalle.\
4.  Puede añadir productos al carrito, el cual se mantiene en
    `localStorage`.\
5.  Una vez que confirma la compra, completa un formulario con sus
    datos.\
6.  Se crea una orden en Firestore con toda la información.\
7.  El usuario recibe feedback inmediato con notificaciones gracias a
    Toastify.

------------------------------------------------------------------------

## Tecnologías utilizadas

-   **React** (con React Router y Context API)
-   **Firebase Firestore** como base de datos
-   **React Hook Form** para la gestión de formularios
-   **React Toastify** para notificaciones
-   **LocalStorage** para persistencia de carrito
-   **Arquitectura contenedor/presentacional** para la organización del
    código

------------------------------------------------------------------------

## Enfoque del Proyecto

Este e-commerce fue desarrollado con el objetivo de mostrar buenas
prácticas en React, enfocándose en:

-   Separación de lógica y UI.\
-   Uso de herramientas modernas para formularios y notificaciones.\
-   Persistencia local y sincronización con base de datos en el momento
    clave (creación de orden).\
-   Escalabilidad para crecer en funcionalidades como usuarios, métodos
    de pago o panel de administración.

------------------------------------------------------------------------

## Estado actual

Actualmente, la aplicación implementa las funcionalidades básicas de un
e-commerce:\
- Visualización de catálogo.\
- Filtrado dinámico.\
- Detalle de producto.\
- Carrito persistente en localStorage.\
- Creación de órdenes en Firestore.

Se encuentra lista para ser ampliada con nuevas características como
autenticación de usuarios, pasarelas de pago o dashboards de
administración.
