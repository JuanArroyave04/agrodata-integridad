# README breve de entrega - AgroData Integridad Pro

## 1. Nombre del estudiante

Juan Esteban Rendon Arroyave.

## 2. Descripción del artefacto

AgroData Integridad Pro es una página web educativa que analiza información rural desde archivos CSV y JSON. La web carga registros de producción, revisa inventario, detecta errores de integridad y muestra resultados en métricas, tablas y un gráfico. También permite exportar reportes en TXT, JSON y PDF.

## 3. Tecnologías y librerías utilizadas

| Tecnología o librería | Función |
|---|---|
| HTML | Estructura principal de la página. |
| CSS | Diseño visual, colores, tarjetas, tablas y diseño adaptable. |
| JavaScript | Lógica para cargar archivos, validar datos, calcular resumen y exportar reportes. |
| PapaParse | Lectura de archivos CSV. |
| Chart.js | Creación del gráfico de integridad. |
| SweetAlert2 | Mensajes visuales para avisos, errores y confirmaciones. |
| Font Awesome | Íconos usados en botones, tarjetas y secciones. |
| jsPDF | Generación del reporte PDF. |

## 4. Cómo ejecutar el proyecto

Usé estos comandos desde la carpeta `carpeta_estudiante`:

```bash
npm install
npm run setup:libs
npm run check
npm run start
```

Después abrí la dirección local que muestra la terminal, normalmente `http://127.0.0.1:5173`.

## 5. Errores encontrados

| Error | Archivo | Solución aplicada |
|---|---|---|
| No estaba completa la validación de cantidades negativas. | js/validators.js | Agregué una regla para marcar como error cualquier cantidad menor que cero. |
| No estaba completa la detección de duplicados. | js/validators.js | Agregué una clave con fecha y producto para detectar registros repetidos. |
| El PDF no se exportaba realmente. | js/reports.js | Implementé la generación del PDF con jsPDF, incluyendo resumen y alertas. |
| El resumen no mostraba todos los cálculos necesarios. | js/validators.js y js/ui.js | Agregué total de producción válida, promedio, porcentaje de integridad y productos diferentes. |
| El guardado local podía fallar si había un reporte dañado. | js/storage.js | Agregué manejo de errores con `try/catch` para evitar que la página se rompiera. |
| La interfaz se veía básica. | css/styles.css e index.html | Mejoré el diseño con una paleta azul, tarjetas, sombras, estados visuales y mejor organización. |

## 6. Conclusión

Con este artefacto aprendí que trabajar con datos no es solo abrir archivos o mostrarlos en pantalla. También es necesario validar la información para saber si es confiable. Un dato vacío, negativo, duplicado o mal escrito puede cambiar los resultados de un reporte y afectar las decisiones que se tomen. También comprendí la importancia de organizar bien los archivos del proyecto, porque separar HTML, CSS, JavaScript, datos y evidencias ayuda a entender mejor el sistema y corregirlo con más facilidad.

La actividad también me permitió practicar el uso de librerías, generación de reportes y documentación de evidencias. Al final, el sistema quedó más claro, funcional y profesional.
