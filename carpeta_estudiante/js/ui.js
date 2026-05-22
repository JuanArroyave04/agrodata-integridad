const UI = (() => {
  let chart = null;

  function escapeHtml(value) {
    return String(value ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }

  function badge(status) {
    if (status === 'ok') return '<span class="badge ok"><i class="fa-solid fa-check"></i> Válido</span>';
    if (status === 'warning') return '<span class="badge warning"><i class="fa-solid fa-triangle-exclamation"></i> Advertencia</span>';
    return '<span class="badge danger"><i class="fa-solid fa-xmark"></i> Error</span>';
  }

  function rowClass(status) {
    if (status === 'ok') return 'row-ok';
    if (status === 'warning') return 'row-warning';
    return 'row-danger';
  }

  function issueText(issues) {
    if (!issues.length) return 'Sin problemas detectados.';
    return issues.map(issue => escapeHtml(issue.message)).join(' | ');
  }

  function number(value) {
    return new Intl.NumberFormat('es-CO').format(value ?? 0);
  }

  function renderMetrics(summary) {
    document.getElementById('totalRegistros').textContent = number(summary.total);
    document.getElementById('registrosValidos').textContent = number(summary.valid);
    document.getElementById('advertencias').textContent = number(summary.warnings);
    document.getElementById('errores').textContent = number(summary.errors);
    document.getElementById('integridad').textContent = `${summary.integrityRate}%`;
    document.getElementById('totalProduccion').textContent = number(summary.totalProduction);
    document.getElementById('promedioProduccion').textContent = number(summary.averageProduction);
    document.getElementById('productosDiferentes').textContent = number(summary.differentProducts);
  }

  function renderProduction(rows) {
    const tbody = document.getElementById('tablaProduccion');
    tbody.innerHTML = rows.map(row => `
      <tr class="${rowClass(row.status)}">
        <td>${escapeHtml(row.fecha) || '-'}</td>
        <td>${escapeHtml(row.producto) || '-'}</td>
        <td>${escapeHtml(row.cantidad) || '-'}</td>
        <td>${escapeHtml(row.unidad) || '-'}</td>
        <td>${escapeHtml(row.responsable) || '-'}</td>
        <td>${escapeHtml(row.archivoOrigen) || '-'}</td>
        <td>${badge(row.status)}<br><small>${issueText(row.issues)}</small></td>
      </tr>
    `).join('');
  }

  function renderInventory(rows) {
    const tbody = document.getElementById('tablaInventario');
    tbody.innerHTML = rows.map(row => `
      <tr class="${rowClass(row.status)}">
        <td>${escapeHtml(row.id) || '-'}</td>
        <td>${escapeHtml(row.producto) || '-'}</td>
        <td>${escapeHtml(row.cantidad) || '-'}</td>
        <td>${escapeHtml(row.unidad) || '-'}</td>
        <td>${escapeHtml(row.estado) || '-'}</td>
        <td>${badge(row.status)}<br><small>${issueText(row.issues)}</small></td>
      </tr>
    `).join('');
  }

  function renderDiagnosis(issues) {
    const list = document.getElementById('listaDiagnostico');
    if (!issues.length) {
      list.innerHTML = '<li><i class="fa-solid fa-circle-check"></i> No se detectaron problemas de integridad.</li>';
      return;
    }

    list.innerHTML = issues.map(issue => `
      <li class="diagnosis-item ${escapeHtml(issue.type)}">
        <span>${escapeHtml(issue.type).toUpperCase()}</span>
        <strong>${escapeHtml(issue.source)}</strong> · fila ${escapeHtml(issue.rowNumber)}: ${escapeHtml(issue.message)}
      </li>
    `).join('');
  }

  function renderChart(summary) {
    const canvas = document.getElementById('graficoIntegridad');
    if (chart) chart.destroy();

    chart = new Chart(canvas, {
      type: 'doughnut',
      data: {
        labels: ['Válidos', 'Advertencias', 'Errores'],
        datasets: [{
          data: [summary.valid, summary.warnings, summary.errors],
          backgroundColor: ['#11b981', '#f59e0b', '#ef4444'],
          borderColor: '#ffffff',
          borderWidth: 4,
          hoverOffset: 10
        }]
      },
      options: {
        cutout: '68%',
        responsive: true,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { boxWidth: 12, usePointStyle: true, color: '#31415f', font: { weight: 700 } }
          },
          tooltip: {
            callbacks: {
              label(context) {
                return `${context.label}: ${context.parsed} registros`;
              }
            }
          }
        }
      }
    });
  }

  function renderAll(report) {
    renderMetrics(report.summary);
    renderProduction(report.productionRows);
    renderInventory(report.inventoryRows);
    renderDiagnosis(report.issues);
    renderChart(report.summary);
  }

  return { renderAll };
})();
