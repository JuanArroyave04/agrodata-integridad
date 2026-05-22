const StorageService = (() => {
  const KEY = 'agrodata_integridad_reporte';

  function saveReport(report) {
    try {
      localStorage.setItem(KEY, JSON.stringify(report));
    } catch (error) {
      console.warn('No fue posible guardar el reporte en localStorage:', error);
    }
  }

  function getReport() {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;

    try {
      return JSON.parse(raw);
    } catch (error) {
      localStorage.removeItem(KEY);
      console.warn('Reporte local corrupto eliminado:', error);
      return null;
    }
  }

  return { saveReport, getReport };
})();
