# Declaración de uso de inteligencia artificial

## Herramienta utilizada

- **Herramienta:** ChatGPT, de OpenAI.
- **Uso:** apoyo para comprender partes de Ionic y Angular, revisar fragmentos de código, analizar errores, recibir propuestas de implementación y mejorar la documentación.

## Forma de trabajo

La asistencia se realizó durante el desarrollo y de manera gradual. Se compartieron fragmentos de archivos, dudas concretas, mensajes de la terminal y resultados de pruebas. A partir de ese material, ChatGPT explicó conceptos, sugirió soluciones y, en algunas ocasiones, proporcionó fragmentos de código.

Las propuestas se revisaron y se incorporaron al proyecto local cuando resultaron adecuadas. La estudiante decidió qué funcionalidades debía tener la aplicación, preparó los datos, realizó ajustes y comprobó el resultado ejecutando el proyecto.

## Consultas principales realizadas

Los siguientes puntos resumen los tipos de consultas realizadas; no son transcripciones literales de todas las conversaciones:

1. Consultar cómo está organizada una aplicación Ionic con Angular y para qué sirven sus páginas, pestañas y servicios.
2. Revisar fragmentos de TypeScript, HTML y SCSS del proyecto y comprender cómo se relacionan.
3. Consultar cómo cargar productos y categorías desde un archivo JSON local.
4. Pedir orientación para mostrar los productos y filtrarlos por categoría.
5. Consultar cómo organizar un pedido que permita agregar productos, cambiar cantidades, eliminar elementos y calcular el total.
6. Solicitar ayuda para preparar el detalle del pedido y abrir WhatsApp con un mensaje dirigido al número de la cafetería.
7. Consultar cómo presentar las sucursales y enlazar sus ubicaciones con un servicio de mapas.
8. Pedir sugerencias para mejorar la distribución, los botones, los colores y la tipografía de las pantallas.
9. Compartir errores, advertencias de ESLint y resultados de `npm run build` para entenderlos y corregirlos.
10. Consultar cómo organizar los cambios en Git, crear commits y publicarlos en GitHub.
11. Solicitar ayuda para preparar el README y esta declaración de uso de IA.

## Partes del proyecto que recibieron asistencia

La asistencia incluyó explicaciones, sugerencias visuales y fragmentos de código para distintas partes. No se solicitó generar de una sola vez todo el repositorio.

| Parte del proyecto | Tipo de asistencia recibida | Revisión, decisiones o cambios realizados por la estudiante |
|---|---|---|
| `src/app/services/cafeteria.service.ts` | Orientación para obtener los datos del menú desde el archivo JSON y utilizar el servicio en la aplicación. | Preparó el archivo JSON, definió su contenido y revisó que los productos se mostraran en el menú. |
| `src/app/tab1/` | Propuestas y revisión de fragmentos para presentar los productos, filtrar por categoría y organizar las tarjetas y los botones. También se sugirieron ajustes de estilos. | Eligió los productos, precios y descripciones; definió las categorías; tomó las decisiones de diseño y ajustó la presentación hasta obtener el resultado que quería. |
| `src/app/services/pedido.service.ts` | Se proporcionó orientación y código para las operaciones principales del pedido: agregar, aumentar, disminuir, eliminar, vaciar y calcular el total. | Incorporó el servicio al proyecto y probó las operaciones desde la aplicación. También definió el comportamiento esperado del pedido. |
| `src/app/tab2/` | Se propusieron fragmentos para mostrar el resumen del pedido y preparar el mensaje de WhatsApp. La asistencia incluyó la construcción del texto con productos, cantidades, precios y total, y la apertura del enlace de WhatsApp. | Indicó el número de contacto de la cafetería, incorporó comentarios explicativos, revisó el texto del mensaje y probó el recorrido desde el menú hasta WhatsApp. Posteriormente ajustó los estilos para mantener la misma tipografía y apariencia que las otras secciones. |
| `src/app/tab3/` | Sugerencias para organizar las tarjetas de sucursales y enlazar las ubicaciones con un mapa. | Proporcionó y revisó las ubicaciones de referencia, decidió cuáles conservar y pidió retirar una ubicación incorrecta. |
| Archivos SCSS y presentación general | Sugerencias de distribución, tamaños, colores, botones, espacios y tipografía. | Comparó los resultados en pantalla, indicó los cambios que quería y ajustó el diseño hasta quedar conforme con el aspecto final. |
| `README.md` e `IA.md` | Apoyo para ordenar y redactar la documentación. | Revisó la información y decidió qué datos y capturas incluir en la entrega. |

## Trabajo realizado directamente por la estudiante

Durante el desarrollo, la estudiante realizó personalmente tareas importantes para definir el contenido y el funcionamiento del proyecto:

- Preparó el archivo JSON con los productos y las categorías.
- Eligió los productos que forman parte del menú.
- Definió los precios y las descripciones.
- Decidió cómo debía funcionar la selección, revisión y modificación del pedido.
- Definió que el pedido pudiera continuarse por WhatsApp y proporcionó el número de contacto.
- Eligió y revisó las ubicaciones de referencia para la sección de sucursales.
- Tomó decisiones sobre los colores, la distribución, los botones y la presentación visual.
- Incorporó y revisó los cambios en el proyecto local.
- Ejecutó la aplicación y probó personalmente las funcionalidades.
- Ejecutó comandos de ESLint y compilación, revisó sus resultados y realizó los ajustes necesarios.
- Organizó los cambios con Git, creó commits y publicó el repositorio en GitHub.

## Relación con la práctica Photo Gallery

Como punto de partida se utilizó una plantilla/proyecto Ionic existente. También se tuvieron en cuenta los conocimientos trabajados en clase con **Photo Gallery**, una práctica que utilizaba Ionic y Capacitor Camera.

Esa práctica sirvió como antecedente para familiarizarse con la estructura de una aplicación Ionic. No se adaptó directamente el código de Photo Gallery a Café de Acá; se desarrolló una aplicación con otra finalidad y funcionalidades propias.

## Comprobaciones realizadas

La estudiante realizó las comprobaciones en su entorno de desarrollo:

- **Pruebas manuales:** probó el menú, los filtros por categoría, la incorporación de productos, los controles de cantidad, la eliminación de productos, el cálculo del total, la apertura de WhatsApp y la sección de sucursales.
- **ESLint:** ejecutó `npx eslint` sobre `src/app/tab1/tab1.page.ts` y `src/app/tab2/tab2.page.ts`. En esas ejecuciones no se informaron errores.
- **Compilación:** ejecutó `npm run build` y obtuvo una compilación correcta. Se mostraron advertencias de Browserslist sobre versiones antiguas de navegadores configurados en el proyecto, pero no impidieron completar la compilación.
- **Git:** revisó los cambios, los organizó en commits separados y publicó los commits en el repositorio remoto.

No se afirma que se hayan ejecutado pruebas automatizadas que no formen parte de estas comprobaciones.

## Responsabilidad académica

ChatGPT fue utilizado como una herramienta de asistencia y no como sustituto de las decisiones y pruebas de la estudiante. La estudiante definió el contenido, las funcionalidades esperadas y el diseño; incorporó y revisó las propuestas que decidió utilizar; probó la aplicación y es responsable de comprender y poder explicar el funcionamiento del trabajo presentado.

La asistencia de IA se describe por las partes en las que intervino, sin asignar un porcentaje que no haya sido medido de manera verificable.
