(() => {
  'use strict';
  // Keep original CSV names and order. Commission is cash received.
  const ids = ['register', 'first', 'active', 'spend', 'commission', 'prev', 'retained', 'accrued', 'month'];
  const field = id => document.getElementById('f-' + id);
  function read(id) {
    const input = field(id);
    if (!input || !input.value || !input.validity.valid) return null;
    if (id === 'month') return /^\d{4,}-\d{2}$/.test(input.value) ? input.value : null;
    return Number.isFinite(input.valueAsNumber) ? input.valueAsNumber : null;
  }
  const money = new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD'});
  const write = (id, value) => { field(id).textContent = value ?? '—'; };
  const percent = (part, total) => part !== null && total > 0 && part <= total
    ? (100 * part / total).toFixed(1) + '%' : null;

  function render() {
    const v = Object.fromEntries(ids.map(id => [id, read(id)]));
    write('first-rate', percent(v.first, v.register));
    write('arppu', v.active > 0 && v.spend !== null ? money.format(v.spend / v.active) : null);
    write('take', percent(v.accrued, v.spend));
    write('active-rate', field('month') ? v.active : null);
    write('retention', v.active !== null && v.retained > v.active ? null : percent(v.retained, v.prev));
    write('t2', v.spend === null ? null : money.format(Math.max(0, 10000 - v.spend)));
  }
  ids.forEach(id => field(id)?.addEventListener('input', render));
  render();

  field('export').addEventListener('click', () => {
    const rows = ids.map(id => id + ',' + (read(id) ?? ''));
    const csv = ['metric,value', ...rows, ''].join('\n');
    const url = URL.createObjectURL(new Blob([csv], {type: 'text/csv;charset=utf-8'}));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'jxzne-partner-summary.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 500);
  });
})();
