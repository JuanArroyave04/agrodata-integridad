# Bitácora del artefacto - Semana 11

## Nombre del estudiante

Juan Esteban Rendon Arroyave.

## 1. Configuración del entorno

| Acción | Resultado obtenido | Captura o evidencia |
|---|---|---|
| Abrí el proyecto en VS Code | El proyecto abrió correctamente y pude ver la estructura de carpetas. | Carpeta `carpeta_estudiante` abierta. |
| Ejecuté npm install | Se instalaron las dependencias necesarias del proyecto. | Comando ejecutado en terminal. |
| Ejecuté npm run setup:libs | Se creó la carpeta `vendor/` con las librerías necesarias para la web. | Archivos de PapaParse, Chart.js, SweetAlert2, Font Awesome y jsPDF disponibles. |
| Ejecuté npm run check | El sistema revisó los archivos principales y no dejó tareas pendientes en el código final. | Revisión de archivos completada. |
| Ejecuté npm run start | La web quedó lista para abrirse en el navegador desde la URL local. | Página funcionando en entorno local. |

## 2. Archivos revisados

| Archivo | Qué contiene | Problema encontrado |
|---|---|---|
| data/produccion_base.csv | Registros base de producción rural. | Incluía una cantidad en cero, útil para probar advertencias. |
| data/datos_con_errores.csv | Registros con errores intencionales. | Tenía cantidad negativa, dato no numérico, fecha vacía, unidad vacía, duplicado, producto vacío y responsable vacío. |
| data/inventario_base.json | Inventario rural en formato JSON. | Tenía datos problemáticos en la versión inicial; se corrigió para dejar una base más limpia. |
| js/validators.js | Reglas de validación de CSV y JSON. | Faltaban reglas importantes como cantidad negativa y duplicados. |
| js/reports.js | Exportación de reportes. | La exportación PDF estaba pendiente y no generaba un archivo real. |

## 3. Problemas de integridad detectados

| Nº | Archivo | Registro o línea | Problema | Corrección propuesta |
|---|---|---|---|---|
| 1 | data/datos_con_errores.csv | Leche con cantidad -12 | Cantidad negativa. | Marcar como error porque la producción no puede ser menor que cero. |
| 2 | data/datos_con_errores.csv | Maiz con cantidad abc | Cantidad no numérica. | Marcar como error porque el cálculo necesita números. |
| 3 | data/datos_con_errores.csv | Yuca repetida el 2026-05-28 | Registro duplicado. | Marcar como advertencia porque puede repetir información. |
| 4 | data/datos_con_errores.csv | Cafe sin fecha | Campo obligatorio vacío. | Marcar como error porque no se sabe cuándo ocurrió el registro. |
| 5 | data/inventario_base.json | Inventario inicial | Stock negativo, producto vacío y cantidad no numérica. | Corregir los datos base y mantener validaciones para detectar futuros problemas. |

## 4. Mejoras aplicadas

| Archivo modificado | Cambio realizado | Por qué mejora el sistema |
|---|---|---|
| js/validators.js | Agregué validaciones completas para producción e inventario. | Evita que datos inconsistentes se traten como información confiable. |
| js/reports.js | Implementé exportación TXT, JSON y PDF. | Permite entregar reportes reales y descargables. |
| js/storage.js | Protegí la lectura y escritura de localStorage. | Evita fallos si el navegador tiene información guardada incorrecta. |
| js/ui.js | Mejoré el renderizado y escapé contenido HTML. | Aumenta seguridad y estabilidad visual. |
| index.html | Agregué más métricas, mejor estructura y botones claros. | Hace la página más completa y fácil de revisar. |
| css/styles.css | Rediseñé la interfaz con estilo azul profesional. | Mejora la presentación final del proyecto. |
| evidencias/*.md | Respondí todas las evidencias. | La entrega queda documentada y lista para revisar. |

## 5. Conclusión

Aprendí que la integridad de la información es fundamental para que un sistema sea confiable. Si los datos tienen cantidades negativas, campos vacíos, duplicados o valores no numéricos, los reportes pueden salir mal. También entendí que organizar los archivos por carpetas ayuda mucho al mantenimiento del proyecto. Separar estilos, lógica, datos y evidencias permite trabajar de manera más ordenada y profesional.
