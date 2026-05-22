# AgroData Integridad Pro - Entrega final Semana 11

**Tema:** Manejo de archivos y datos simples; integridad y organización de información.  
**Estudiante:** Juan Esteban Rendon Arroyave.  
**Estado:** Proyecto corregido, documentado y listo para entregar.

## Descripción general

Este paquete contiene una web educativa para analizar datos rurales desde archivos CSV y JSON. La aplicación carga registros de producción, revisa inventario, detecta errores de integridad, muestra métricas, genera un gráfico y permite exportar reportes en TXT, JSON y PDF.

## Estructura principal

```text
carpeta_estudiante/
├── index.html
├── css/styles.css
├── js/app.js
├── js/dataService.js
├── js/reports.js
├── js/storage.js
├── js/ui.js
├── js/validators.js
├── data/produccion_base.csv
├── data/datos_con_errores.csv
├── data/inventario_base.json
├── evidencias/
├── reportes/
├── scripts/
└── package.json
```

## Mejoras finales aplicadas

- Validación completa de campos vacíos, cantidades negativas, datos no numéricos, duplicados, unidades vacías y stock de inventario.
- Cálculo correcto de total de registros, válidos, advertencias, errores, porcentaje de integridad, total de producción, promedio y productos diferentes.
- Exportación funcional en TXT, JSON y PDF.
- Interfaz visual mejorada con diseño azul premium, tarjetas, gráfico, tabla clara y estados visuales.
- Evidencias y preguntas del estudiante respondidas en Markdown.
- Archivos relacionados con Git eliminados para poder iniciar un repositorio nuevo desde cero.

## Cómo ejecutar

```bash
cd carpeta_estudiante
npm install
npm run setup:libs
npm run check
npm run start
```

Luego se abre el enlace que muestra la terminal, normalmente:

```text
http://127.0.0.1:5173
```

## Nota sobre los datos de prueba

El archivo `datos_con_errores.csv` se conserva con inconsistencias intencionales porque permite demostrar que el sistema sí detecta errores, advertencias y duplicados. El inventario base fue corregido para quedar usable como archivo JSON principal.
