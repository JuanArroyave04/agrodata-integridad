# Evidencias del examen - Semana 11

## Nombre del estudiante

Juan Esteban Rendon Arroyave.

---

## 1. Diagnóstico inicial

Al abrir el proyecto por primera vez encontré una web organizada, pero todavía incompleta. La página tenía una estructura funcional, cargaba archivos CSV y JSON, mostraba tablas, métricas y botones de exportación, pero algunas partes de la lógica estaban pendientes o no funcionaban de forma completa.

- La página abre correctamente?: Sí, la página abre correctamente cuando se ejecuta con el entorno local.
- La consola muestra errores?: La estructura no tenía un error grave que impidiera abrir la página, pero sí había funciones incompletas y validaciones pendientes.
- Qué botones funcionan?: El botón de analizar datos funcionaba como base para cargar información. Después de la corrección también funcionan las exportaciones TXT, JSON y PDF.
- Qué botones fallan?: Antes de corregir, el botón de exportar PDF no generaba un archivo real porque la función estaba pendiente.

---

## 2. Errores encontrados

| Número | Archivo | Error encontrado | Tipo de error | Cómo lo corregí |
|---|---|---|---|---|
| 1 | js/validators.js | No estaba completa la regla para detectar cantidades negativas. | Validación de datos | Agregué una condición para marcar como error cualquier cantidad menor que cero. |
| 2 | js/validators.js | No estaba completa la detección de registros duplicados. | Integridad de información | Agregué una clave con fecha y producto para identificar registros repetidos. |
| 3 | js/reports.js | La exportación PDF estaba pendiente. | Funcionalidad incompleta | Implementé la generación del PDF con jsPDF, incluyendo resumen y alertas. |
| 4 | js/storage.js | El reporte guardado podía romper la página si el JSON local estaba dañado. | Robustez | Agregué manejo de errores al leer localStorage. |
| 5 | index.html y css/styles.css | La presentación visual era básica. | Diseño e interfaz | Mejoré la estructura visual con un diseño azul, tarjetas, botones claros y mejor lectura. |

---

## 3. Pruebas de integridad de datos

| Caso | Datos usados | Resultado esperado | Resultado obtenido | Cumple? |
|---|---|---|---|---|
| Campo vacío | Registro de Café sin fecha y registro sin producto. | Error | El sistema marcó el campo obligatorio como vacío. | Sí |
| Cantidad negativa | Leche con cantidad -12. | Error | El sistema marcó que la cantidad no puede ser negativa. | Sí |
| Cantidad no numérica | Maiz con cantidad abc. | Error | El sistema detectó que la cantidad no era numérica. | Sí |
| Duplicado | Yuca repetida el 2026-05-28. | Advertencia | El sistema detectó que ya existía un registro con la misma fecha y producto. | Sí |
| Registro válido | Leche, 18 litros, responsable Ana. | Registro guardado como válido | El registro se mostró como válido y se incluyó en los cálculos. | Sí |

---

## 4. Pruebas con CSV

Al cargar los archivos CSV, el sistema leyó los encabezados `fecha`, `producto`, `cantidad`, `unidad` y `responsable`. Los registros válidos se procesaron correctamente y los registros con problemas quedaron marcados como errores o advertencias.

En `produccion_base.csv` se encontraron datos útiles para el análisis, incluyendo una cantidad en cero que el sistema clasificó como advertencia. En `datos_con_errores.csv` se detectaron problemas como cantidad negativa, cantidad no numérica, fecha vacía, unidad vacía, producto vacío, responsable vacío, cantidad inusualmente alta y registro duplicado.

---

## 5. Pruebas con JSON

Al revisar `inventario_base.json`, el sistema leyó correctamente los objetos de inventario. El archivo quedó con estructura válida y productos completos. También se mantuvo una revisión para detectar stock en cero, cantidades negativas, cantidades no numéricas, IDs duplicados, productos vacíos y estados no reconocidos si aparecen en el futuro.

La prueba confirmó que el sistema no solo muestra el JSON, sino que también revisa si la información es confiable antes de presentarla como correcta.

---

## 6. Mejora aplicada

Apliqué una mejora general al sistema. La interfaz pasó a tener un diseño azul más profesional, tarjetas de métricas, mejores botones, tabla más clara, diagnóstico visual y estados diferenciados para registros válidos, advertencias y errores.

También mejoré la parte interna: validaciones completas, cálculos correctos, exportación PDF real, exportación JSON estructurada, reporte TXT, protección de localStorage y documentación completa.

---

## 7. Reflexión final

Este trabajo me ayudó a entender que manejar archivos y datos simples requiere orden y revisión. No basta con cargar un CSV o un JSON en una página; también es necesario comprobar que la información sea correcta, completa y coherente. Cuando un sistema acepta cantidades negativas, campos vacíos, datos no numéricos o registros duplicados, los cálculos y reportes pueden perder confiabilidad.

También aprendí que organizar los archivos en carpetas facilita mucho el trabajo. Separar HTML, CSS, JavaScript, datos, reportes y evidencias permite encontrar problemas más rápido y mejorar el proyecto sin desordenarlo. La integridad de la información es importante porque ayuda a tomar decisiones basadas en datos reales y no en registros equivocados.

Finalmente, entendí que documentar el proceso es parte del trabajo. Al escribir las evidencias puedo demostrar qué encontré, qué corregí y cómo probé que el sistema funciona. Un buen proyecto debe funcionar bien, verse claro y explicar correctamente lo que hace.
