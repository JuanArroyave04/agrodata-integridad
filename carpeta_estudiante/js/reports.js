const Reports = (() => {
  function formatDate(value = new Date()) {
    return new Date(value).toLocaleString('es-CO', {
      dateStyle: 'medium',
      timeStyle: 'short'
    });
  }

  function buildPlainTextReport(report) {
    const lines = [];
    lines.push('REPORTE DE INTEGRIDAD - AGRODATA INTEGRIDAD PRO');
    lines.push('=================================================');
    lines.push(`Fecha de generación: ${formatDate(report.generatedAt)}`);
    lines.push('');
    lines.push('RESUMEN');
    lines.push(`Total de registros analizados: ${report.summary.total}`);
    lines.push(`Registros válidos: ${report.summary.valid}`);
    lines.push(`Advertencias: ${report.summary.warnings}`);
    lines.push(`Errores: ${report.summary.errors}`);
    lines.push(`Porcentaje de integridad: ${report.summary.integrityRate}%`);
    lines.push(`Total de producción válida: ${report.summary.totalProduction}`);
    lines.push(`Promedio de producción válida: ${report.summary.averageProduction}`);
    lines.push(`Productos diferentes: ${report.summary.differentProducts}`);
    lines.push('');
    lines.push('PROBLEMAS DETECTADOS');

    if (!report.issues.length) {
      lines.push('No se detectaron problemas de integridad.');
    } else {
      report.issues.forEach((issue, index) => {
        lines.push(`${index + 1}. [${issue.type.toUpperCase()}] ${issue.source} fila ${issue.rowNumber}: ${issue.message}`);
      });
    }

    return lines.join('\n');
  }

  function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function exportTxt(report) {
    downloadFile('reporte_integridad_agrodata.txt', buildPlainTextReport(report), 'text/plain;charset=utf-8');
  }

  function exportJson(report) {
    const payload = {
      nombreReporte: 'Reporte de integridad AgroData Integridad Pro',
      fechaGeneracion: report.generatedAt,
      resumen: report.summary,
      alertasEncontradas: report.issues,
      registrosProduccion: report.productionRows,
      registrosInventario: report.inventoryRows
    };
    downloadFile('reporte_integridad_agrodata.json', JSON.stringify(payload, null, 2), 'application/json;charset=utf-8');
  }

  function exportPdf(report) {
    if (!window.jspdf || !window.jspdf.jsPDF) {
      Swal.fire({
        icon: 'error',
        title: 'No se pudo crear el PDF',
        text: 'La librería jsPDF no está cargada correctamente.'
      });
      return;
    }

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 14;
    let y = 18;

    function addLine(text, size = 10, isBold = false) {
      if (y > pageHeight - 18) {
        doc.addPage();
        y = 18;
      }
      doc.setFont('helvetica', isBold ? 'bold' : 'normal');
      doc.setFontSize(size);
      const wrapped = doc.splitTextToSize(text, pageWidth - margin * 2);
      doc.text(wrapped, margin, y);
      y += wrapped.length * (size * 0.43) + 3;
    }

    doc.setFillColor(13, 48, 92);
    doc.rect(0, 0, pageWidth, 32, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.text('AgroData Integridad Pro', margin, 16);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('Reporte técnico de integridad de información', margin, 24);

    doc.setTextColor(20, 29, 47);
    y = 42;
    addLine(`Fecha de generación: ${formatDate(report.generatedAt)}`, 10);
    addLine(`Total analizado: ${report.summary.total} registros`, 11, true);
    addLine(`Válidos: ${report.summary.valid} · Advertencias: ${report.summary.warnings} · Errores: ${report.summary.errors} · Integridad: ${report.summary.integrityRate}%`, 10);
    addLine(`Producción válida total: ${report.summary.totalProduction} · Promedio: ${report.summary.averageProduction} · Productos diferentes: ${report.summary.differentProducts}`, 10);

    y += 2;
    addLine('Problemas detectados', 13, true);
    if (!report.issues.length) {
      addLine('No se detectaron problemas de integridad.', 10);
    } else {
      report.issues.slice(0, 35).forEach((issue, index) => {
        addLine(`${index + 1}. [${issue.type.toUpperCase()}] ${issue.source} fila ${issue.rowNumber}: ${issue.message}`, 9);
      });
      if (report.issues.length > 35) {
        addLine(`El reporte completo contiene ${report.issues.length} alertas. Revise la exportación JSON para ver todas.`, 9, true);
      }
    }

    doc.save('reporte_integridad_agrodata.pdf');
  }

  return { buildPlainTextReport, exportTxt, exportJson, exportPdf };
})();
