# Café de Acá

Aplicación desarrollada para la materia **Programación 6** con Ionic, Angular y TypeScript. Permite consultar el menú de una cafetería, seleccionar productos, revisar un pedido y continuarlo por WhatsApp. También incluye una sección con ubicaciones de referencia de sucursales.

**Autora:** Ximena Cáceres  
**Materia:** Programación 6  
**Repositorio:** [github.com/ximecaceres/programaci-n6](https://github.com/ximecaceres/programaci-n6)

## Descripción

Café de Acá está organizada en tres secciones:

- **Menú:** muestra los productos disponibles y permite filtrarlos por categoría.
- **Mi pedido:** reúne los productos seleccionados, permite cambiar las cantidades, eliminar productos y consultar el total.
- **Sucursales:** muestra ubicaciones de referencia y permite abrirlas en un mapa.

El proyecto se inició a partir de una plantilla Ionic existente y de los conocimientos trabajados durante las clases. La práctica Photo Gallery, realizada con Ionic y Capacitor Camera, sirvió como antecedente para conocer la estructura general de una aplicación Ionic. No se reutilizó directamente el código de esa práctica.

## Funcionalidades

### Menú

- Carga los productos y las categorías desde un archivo JSON local.
- Muestra el nombre, la descripción y el precio de cada producto.
- Permite filtrar los productos por categoría.
- Señala los productos destacados.
- Permite agregar productos al pedido.

### Mi pedido

- Muestra los productos seleccionados desde el menú.
- Permite aumentar y disminuir las cantidades.
- Permite eliminar productos individualmente o vaciar el pedido.
- Calcula el importe de cada producto según su cantidad y el total general.

### Continuar el pedido por WhatsApp

El botón **«Continuar con el pedido por WhatsApp»** prepara un mensaje con los productos, las cantidades, los precios y el total. Luego abre WhatsApp con el mensaje dirigido al número **+595 974 246696**.

El cliente puede revisar el contenido y enviarlo desde WhatsApp. La aplicación no envía mensajes automáticamente ni procesa pagos.

### Sucursales

- Presenta ubicaciones de referencia definidas para el proyecto.
- Permite abrir cada ubicación en un servicio de mapas.

> Las ubicaciones se utilizan como referencias para el trabajo académico. No deben interpretarse como confirmación de que existan locales comerciales de Café de Acá en esas direcciones.

## Capturas de pantalla

### 1. Menú principal

<p align="center">
  <img src="entrega/capturas/menu.png" width="700" alt="Menú principal de Café de Acá">
</p>

---

### 2. Mi pedido

<p align="center">
  <img src="entrega/capturas/pedido.png" width="700" alt="Sección Mi pedido">
</p>

---

### 3. Sucursales

<p align="center">
  <img src="entrega/capturas/sucursales.png" width="700" alt="Sección de sucursales">
</p>

## Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| Ionic Framework | Componentes y estructura de la interfaz |
| Angular | Organización de páginas, componentes y servicios |
| TypeScript | Lógica de la aplicación |
| Capacitor | Base para ejecutar la aplicación en plataformas nativas |
| Angular HttpClient | Lectura del archivo JSON local |
| SCSS | Estilos y adaptación visual de las pantallas |
| Ionicons | Iconos de navegación e interfaz |
| RxJS | Manejo de operaciones asíncronas |

Las dependencias y sus versiones se pueden consultar en `cafe-de-aca/package.json`.

## Datos del menú

Los productos y las categorías se encuentran en:

```text
cafe-de-aca/src/assets/data/cafeteria.json
```

La dirección del archivo se configura mediante `urlDatos` en los archivos de entorno de Angular. El servicio `CafeteriaService` obtiene esos datos para mostrarlos en el menú.

## Gestión del pedido

La lógica del pedido se encuentra en `PedidoService`. Este servicio permite agregar productos, modificar cantidades, eliminar elementos, vaciar el pedido y calcular el total.

La pantalla **Mi pedido** utiliza esa información para mostrar el resumen y preparar el mensaje que se abre en WhatsApp.

## Cómo ejecutar el proyecto

Se necesita tener Node.js y el CLI de Ionic instalados.

Desde una terminal, ejecutar:

```bash
cd cafe-de-aca
npm install
ionic serve
```

Para comprobar la compilación de producción:

```bash
npm run build
```

## APK

Cuando se genere el APK de Android, guardalo en la carpeta `entrega/`. Se puede conservar el nombre original `app-debug.apk` o renombrarlo, por ejemplo, como `Cafe-de-Aca.apk`.

## Organización del repositorio

La estructura de entrega queda organizada de la siguiente manera:

```text
programaci-n6/
├── README.md
├── IA.md
├── entrega/
│   ├── Cafe-de-Aca.apk
│   └── capturas/
│       ├── menu.png
│       ├── pedido.png
│       └── sucursales.png
└── cafe-de-aca/
    ├── src/
    │   ├── app/
    │   │   ├── services/
    │   │   │   ├── cafeteria.service.ts
    │   │   │   └── pedido.service.ts
    │   │   ├── tab1/
    │   │   ├── tab2/
    │   │   ├── tab3/
    │   │   └── tabs/
    │   ├── assets/
    │   │   └── data/
    │   │       └── cafeteria.json
    │   └── environments/
    ├── angular.json
    └── package.json
```

- `entrega/`: contiene el APK final cuando esté generado.
- `entrega/capturas/`: contiene las imágenes utilizadas en este README.
- `cafe-de-aca/src/app/tab1/`: contiene la pantalla del menú.
- `cafe-de-aca/src/app/tab2/`: contiene la pantalla del pedido y la opción de WhatsApp.
- `cafe-de-aca/src/app/tab3/`: contiene la pantalla de sucursales.
- `cafe-de-aca/src/app/services/`: contiene los servicios para los datos del menú y la gestión del pedido.
- `cafe-de-aca/src/assets/data/cafeteria.json`: contiene los productos y las categorías.

## Uso de inteligencia artificial

Se utilizó ChatGPT como herramienta de asistencia durante algunas etapas del desarrollo. El alcance de esa asistencia y las tareas realizadas directamente por la estudiante se describen en [IA.md](IA.md).
