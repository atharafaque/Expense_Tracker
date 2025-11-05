import React, {useEffect, useState} from 'react';
import api from '../utils/api';
import { Pie, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';
import { exportPDF } from '../utils/pdf';

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function Dashboard(){
  const [tx, setTx] = useState([]);

  useEffect(()=> setTx(api.getTransactions()), []);

  const byCategory = () => {
    const map = {};
    tx.forEach(t=>{
      const c = t.category || api.autoCategorize(t.description||'', Number(t.amount||0));
      map[c] = (map[c]||0) + Number(t.amount||0);
    });
    return map;
  };

  const categories = Object.keys(byCategory());
  const amounts = Object.values(byCategory());

  const pieData = {
    labels: categories,
    datasets: [{ data: amounts }]
  };

  const barData = {
    labels: tx.map(t=> new Date(t.date).toLocaleDateString()),
    datasets: [{ label: 'Amount', data: tx.map(t=> Number(t.amount)) }]
  };

  return (
    <div>
      <div className="card">
        <h3>Summary</h3>
        <div style={{display:'flex', gap:20}}>
          <div style={{flex:1}}>
            <h4>Spending by Category</h4>
            {categories.length>0 ? <Pie data={pieData} /> : <div>No data</div>}
          </div>
          <div style={{flex:1}}>
            <h4>Transactions over time</h4>
            {tx.length>0 ? <Bar data={barData} /> : <div>No data</div>}
          </div>
        </div>
        <div style={{marginTop:12}}>
          <button onClick={()=> exportPDF(tx)}>Export PDF Report</button>
        </div>
      </div>
    </div>
  );
}
