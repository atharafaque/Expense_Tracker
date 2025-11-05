import jsPDF from 'jspdf';

export function exportPDF(rows){
  if(!rows || rows.length===0) return alert('No data');
  const doc = new jsPDF();
  doc.setFontSize(14);
  doc.text('Expense Report', 14, 20);
  const startY = 30;
  rows.slice(0,20).forEach((r,i)=>{
    const line = `${i+1}. ${r.description} | ${r.category} | ₹${r.amount} | ${new Date(r.date).toLocaleString()}`;
    doc.text(line, 14, startY + i*8);
  });
  doc.save('expense-report.pdf');
}
