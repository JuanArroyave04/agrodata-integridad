const DataService = (() => {
  async function loadText(path) {
    const response = await fetch(path, { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`No fue posible leer el archivo: ${path}`);
    }
    return response.text();
  }

  async function loadJson(path) {
    const response = await fetch(path, { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`No fue posible leer el JSON: ${path}`);
    }

    try {
      return await response.json();
    } catch (error) {
      throw new Error(`El JSON tiene una estructura inválida: ${path}`);
    }
  }

  async function loadCsv(path) {
    if (typeof Papa === 'undefined') {
      throw new Error('PapaParse no está cargado. Ejecuta npm install y npm run setup:libs.');
    }

    const csv = await loadText(path);
    const parsed = Papa.parse(csv, {
      header: true,
      skipEmptyLines: 'greedy',
      transformHeader: header => String(header).trim().toLowerCase(),
      transform: value => typeof value === 'string' ? value.trim() : value
    });

    if (parsed.errors.length > 0) {
      console.warn(`Advertencias al leer CSV ${path}:`, parsed.errors);
    }

    return parsed.data.map(row => ({ ...row, archivoOrigen: path }));
  }

  async function loadAllData() {
    const produccionBase = await loadCsv('data/produccion_base.csv');
    const produccionConErrores = await loadCsv('data/datos_con_errores.csv');
    const inventario = await loadJson('data/inventario_base.json');

    if (!Array.isArray(inventario)) {
      throw new Error('El inventario JSON debe ser un arreglo de objetos.');
    }

    return {
      produccion: [...produccionBase, ...produccionConErrores],
      inventario
    };
  }

  return { loadAllData, loadCsv, loadJson };
})();
