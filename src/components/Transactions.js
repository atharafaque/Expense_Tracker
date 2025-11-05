import React, {useState, useEffect} from 'react';
import api from '../utils/api';
import TransactionForm from './TransactionForm';
import { exportToCSV } from '../utils/csv';

export default function Transactions(){
  const [tx, setTx] = useState([]);
  const [editing, setEditing] = useState(null);

  const load = ()=> setTx(api.getTransactions());

  useEffect(()=> load(), []);

  const remove = (id)=>{
    if(!window.confirm('Delete transaction?')) return;
    api.deleteTransaction(id);
    load();
  };

  const save = (t)=> {
    const cat = t.category || api.autoCategorize(t.description||'', Number(t.amount||0));
    api.saveTransaction({...t, category:cat, date: t.date || new Date().toISOString()});
    setEditing(null);
    load();
  };

  return (
    <div>
      <div className="card">
        <h3>Transactions</h3>
        <button onClick={()=> setEditing({})}>Add Transaction</button>
        <button onClick={()=> exportToCSV(tx, 'transactions')}>Export CSV</button>
      </div>
      {editing && <TransactionForm initial={editing} onSave={save} onCancel={()=>setEditing(null)} />}
      <div className="card">
        <table className="tx-list">
          <thead><tr><th>Date</th><th>Description</th><th>Category</th><th>Amount</th><th>Actions</th></tr></thead>
          <tbody>
            {tx.map(t=>(
              <tr key={t.id}>
                <td>{new Date(t.date).toLocaleString()}</td>
                <td>{t.description}</td>
                <td>{t.category}</td>
                <td>₹ {t.amount}</td>
                <td className="actions">
                  <button onClick={()=> setEditing(t)}>Edit</button>
                  <button onClick={()=> remove(t.id)}>Delete</button>
                </td>
              </tr>
            ))}
            {tx.length===0 && <tr><td colSpan="5">No transactions yet</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
