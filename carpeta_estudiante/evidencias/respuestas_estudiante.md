# Respuestas del estudiante

## Pregunta 1
¿Por qué es importante separar los archivos HTML, CSS, JavaScript, datos y reportes en carpetas diferentes?

Respuesta:

Es importante separarlos porque cada tipo de archivo cumple una función diferente. El HTML organiza la estructura de la página, el CSS controla el diseño, JavaScript maneja la lógica, los archivos CSV y JSON guardan datos, y los reportes contienen resultados. Tener todo separado permite entender mejor el proyecto, encontrar errores más rápido y hacer cambios sin dañar otras partes.

## Pregunta 2
¿Qué diferencia hay entre un archivo CSV y un archivo JSON?

Respuesta:

Un archivo CSV guarda datos en forma de tabla, separados por comas y con columnas. Es útil para registros simples como fecha, producto, cantidad, unidad y responsable. Un archivo JSON guarda información con una estructura de objetos y propiedades, por eso sirve mejor para datos más organizados o con más detalle. En este proyecto usé CSV para producción y JSON para inventario.

## Pregunta 3
¿Qué significa integridad de la información?

Respuesta:

La integridad de la información significa que los datos sean correctos, completos, coherentes y confiables. Un dato pierde integridad cuando está vacío, repetido, mal escrito, tiene una cantidad negativa o no tiene el formato esperado. En este proyecto revisé la integridad para evitar que los reportes se generaran con información incorrecta.

## Pregunta 4
¿Por qué un valor negativo puede representar un error en un registro de producción?

Respuesta:

Un valor negativo puede representar un error porque la producción normalmente no puede ser menor que cero. Por ejemplo, no tendría sentido registrar -12 litros de leche como producción. Ese tipo de dato puede causar cálculos incorrectos y afectar el total, el promedio y el reporte final. Por eso el sistema lo marca como error.

## Pregunta 5
¿Qué función cumple cada librería utilizada en el proyecto?

Respuesta:

PapaParse permite leer archivos CSV y convertirlos en datos que JavaScript puede procesar. Chart.js permite crear el gráfico de integridad. SweetAlert2 muestra mensajes visuales más claros cuando ocurre una acción, un error o una advertencia. Font Awesome agrega íconos para que la página sea más comprensible. jsPDF permite crear y descargar el reporte en PDF.
