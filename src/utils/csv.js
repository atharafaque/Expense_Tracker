export function exportToCSV(rows, filename='data'){
  if(!rows || rows.length===0) return alert('No data to export');
  const header = Object.keys(rows[0]);
  const csv = [header.join(',')].concat(rows.map(r=> header.map(h=> JSON.stringify(r[h] || '')).join(','))).join('\n');
  const blob = new Blob([csv], {type:'text/csv;charset=utf-8;'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename + '.csv';
  a.click();
  URL.revokeObjectURL(url);
}
