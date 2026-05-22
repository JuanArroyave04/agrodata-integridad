const Validators = (() => {
  const VALID_DATE = /^\d{4}-\d{2}-\d{2}$/;
  const VALID_INVENTORY_STATES = ['disponible', 'bajo', 'agotado', 'revision'];

  function empty(value) {
    return value === undefined || value === null || String(value).trim() === '';
  }

  function normalize(value) {
    return String(value ?? '').trim().toLowerCase();
  }

  function toNumber(value) {
    if (empty(value)) return Number.NaN;
    const normalized = String(value).replace(',', '.').trim();
    return Number(normalized);
  }

  function addIssue(issues, type, message) {
    issues.push({ type, message });
  }

  function statusFromIssues(issues) {
    if (issues.some(issue => issue.type === 'error')) return 'error';
    if (issues.some(issue => issue.type === 'warning')) return 'warning';
    return 'ok';
  }

  function validateDate(value, issues) {
    if (empty(value)) {
      addIssue(issues, 'error', 'La fecha está vacía.');
      return;
    }

    if (!VALID_DATE.test(String(value).trim())) {
      addIssue(issues, 'error', 'La fecha no cumple el formato AAAA-MM-DD.');
      return;
    }

    const date = new Date(`${String(value).trim()}T00:00:00`);
    if (Number.isNaN(date.getTime())) {
      addIssue(issues, 'error', 'La fecha no es válida.');
    }
  }

  function validateProductionRows(rows = []) {
    const seen = new Set();

    return rows.map((row, index) => {
      const issues = [];
      const rowNumber = index + 1;
      const quantity = toNumber(row.cantidad);
      const producto = String(row.producto ?? '').trim();
      const fecha = String(row.fecha ?? '').trim();
      const unidad = String(row.unidad ?? '').trim();
      const responsable = String(row.responsable ?? '').trim();

      validateDate(fecha, issues);

      if (empty(producto)) addIssue(issues, 'error', 'El producto está vacío.');
      if (empty(row.cantidad)) addIssue(issues, 'error', 'La cantidad está vacía.');
      if (!empty(row.cantidad) && Number.isNaN(quantity)) addIssue(issues, 'error', 'La cantidad no es numérica.');
      if (!Number.isNaN(quantity) && quantity < 0) addIssue(issues, 'error', 'La cantidad no puede ser negativa.');
      if (!Number.isNaN(quantity) && quantity === 0) addIssue(issues, 'warning', 'La cantidad es cero; revise si fue intencional.');
      if (!Number.isNaN(quantity) && quantity > 10000) addIssue(issues, 'warning', 'Cantidad inusualmente alta para una producción rural.');
      if (empty(unidad)) addIssue(issues, 'error', 'La unidad está vacía.');
      if (empty(responsable)) addIssue(issues, 'warning', 'El responsable está vacío.');

      const duplicateKey = `${normalize(fecha)}|${normalize(producto)}`;
      if (!empty(fecha) && !empty(producto)) {
        if (seen.has(duplicateKey)) {
          addIssue(issues, 'warning', 'Registro duplicado: ya existe una fila con la misma fecha y producto.');
        } else {
          seen.add(duplicateKey);
        }
      }

      return {
        ...row,
        fecha,
        producto,
        cantidad: String(row.cantidad ?? '').trim(),
        unidad,
        responsable,
        rowNumber,
        quantity,
        issues,
        status: statusFromIssues(issues)
      };
    });
  }

  function validateInventory(items = []) {
    const seenIds = new Set();

    return items.map((item, index) => {
      const issues = [];
      const rowNumber = index + 1;
      const id = String(item.id ?? '').trim();
      const producto = String(item.producto ?? '').trim();
      const unidad = String(item.unidad ?? '').trim();
      const estado = String(item.estado ?? '').trim().toLowerCase();
      const quantity = toNumber(item.cantidad);

      if (empty(id)) addIssue(issues, 'error', 'ID vacío.');
      if (!empty(id)) {
        const normalizedId = normalize(id);
        if (seenIds.has(normalizedId)) addIssue(issues, 'error', 'ID duplicado en inventario.');
        seenIds.add(normalizedId);
      }

      if (empty(producto)) addIssue(issues, 'error', 'Producto vacío.');
      if (empty(item.cantidad)) addIssue(issues, 'error', 'Cantidad vacía.');
      if (!empty(item.cantidad) && Number.isNaN(quantity)) addIssue(issues, 'error', 'Cantidad no numérica.');
      if (!Number.isNaN(quantity) && quantity < 0) addIssue(issues, 'error', 'Cantidad negativa en inventario.');
      if (!Number.isNaN(quantity) && quantity === 0) addIssue(issues, 'warning', 'Stock en cero; el producto debe revisarse.');
      if (empty(unidad)) addIssue(issues, 'warning', 'Unidad vacía.');
      if (empty(estado)) addIssue(issues, 'warning', 'Estado vacío.');
      if (!empty(estado) && !VALID_INVENTORY_STATES.includes(estado)) {
        addIssue(issues, 'warning', 'Estado no reconocido. Use disponible, bajo, agotado o revision.');
      }
      if (!Number.isNaN(quantity) && quantity === 0 && estado !== 'agotado' && estado !== 'bajo') {
        addIssue(issues, 'warning', 'El estado no coincide con el stock en cero.');
      }

      return {
        ...item,
        id,
        producto,
        unidad,
        estado,
        rowNumber,
        quantity,
        issues,
        status: statusFromIssues(issues)
      };
    });
  }

  function createSummary(productionRows = [], inventoryRows = []) {
    const all = [...productionRows, ...inventoryRows];
    const total = all.length;
    const errors = all.filter(row => row.status === 'error').length;
    const warnings = all.filter(row => row.status === 'warning').length;
    const valid = all.filter(row => row.status === 'ok').length;
    const productionValid = productionRows.filter(row => row.status === 'ok');
    const totalProduction = productionValid.reduce((sum, row) => sum + row.quantity, 0);
    const averageProduction = productionValid.length === 0 ? 0 : totalProduction / productionValid.length;
    const differentProducts = new Set(productionRows
      .filter(row => !empty(row.producto))
      .map(row => normalize(row.producto))).size;

    return {
      total,
      valid,
      warnings,
      errors,
      integrityRate: total === 0 ? 0 : Math.round((valid / total) * 100),
      totalProduction: Number(totalProduction.toFixed(2)),
      averageProduction: Number(averageProduction.toFixed(2)),
      productionRecords: productionRows.length,
      inventoryRecords: inventoryRows.length,
      differentProducts
    };
  }

  return { validateProductionRows, validateInventory, createSummary };
})();
