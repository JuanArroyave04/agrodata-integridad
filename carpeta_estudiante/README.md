# AgroData Integridad Pro

## Semana 11 - Entrega final

**Estudiante:** Juan Esteban Rendon Arroyave.  
**Tema:** Manejo de archivos y datos simples; integridad y organización de información.  
**Estado del proyecto:** Corregido, mejorado visualmente y documentado.

---

## 1. Qué construí

Construí una página web llamada **AgroData Integridad Pro**. La página analiza archivos de producción rural en formato `.csv` y datos de inventario en formato `.json`. El sistema detecta errores de integridad, muestra resultados en tablas, presenta métricas, genera un gráfico y permite exportar reportes en TXT, JSON y PDF.

---

## 2. Qué corrige el sistema

El sistema revisa principalmente:

- Campos vacíos.
- Fechas incompletas o mal formadas.
- Cantidades negativas.
- Cantidades no numéricas.
- Cantidades en cero.
- Cantidades demasiado altas.
- Registros duplicados por fecha y producto.
- Productos sin unidad.
- Inventario con stock negativo.
- Estados de inventario no reconocidos.

---

## 3. Librerías utilizadas

| Librería | Función dentro del proyecto |
|---|---|
| PapaParse | Leer y convertir archivos CSV en datos procesables. |
| Chart.js | Crear el gráfico de integridad. |
| SweetAlert2 | Mostrar mensajes profesionales de éxito, error y advertencia. |
| Font Awesome | Agregar íconos a la interfaz. |
| jsPDF | Exportar el reporte en PDF. |

---

## 4. Cómo ejecutar el proyecto

Abrí la carpeta `carpeta_estudiante` en VS Code y ejecuté estos comandos:

```bash
npm install
npm run setup:libs
npm run check
npm run start
```

Después abrí la URL local que muestra la terminal, normalmente:

```text
http://127.0.0.1:5173
```

---

## 5. Archivos principales

```text
carpeta_estudiante/
├── index.html
├── css/styles.css
├── js/app.js
├── js/dataService.js
├── js/validators.js
├── js/reports.js
├── js/storage.js
├── js/ui.js
├── data/produccion_base.csv
├── data/datos_con_errores.csv
├── data/inventario_base.json
└── evidencias/
```

---

## 6. Correcciones aplicadas

- Completé las validaciones pendientes en `js/validators.js`.
- Corregí la detección de cantidades negativas.
- Corregí la detección de duplicados.
- Agregué validación de formato de fecha.
- Mejoré el cálculo de resumen e indicadores.
- Completé la exportación PDF en `js/reports.js`.
- Protegí la lectura de `localStorage` para evitar fallos si el dato guardado está dañado.
- Mejoré la interfaz en `css/styles.css` con un diseño azul más profesional.
- Respondí todos los archivos de evidencias.

---

## 7. Resultado final

El proyecto queda funcionando como una mini-solución educativa completa. La aplicación permite analizar archivos de datos, detectar problemas de integridad, visualizar resultados y generar reportes. Además, la entrega queda organizada, documentada y lista para subir a un repositorio nuevo.
