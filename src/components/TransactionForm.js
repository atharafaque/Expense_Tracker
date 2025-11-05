import React, {useState} from 'react';
import api from '../utils/api';

export default function TransactionForm({initial, onSave, onCancel}){
  const [form, setForm] = useState({
    id: initial.id || '',
    description: initial.description || '',
    amount: initial.amount || '',
    category: initial.category || '',
    date: initial.date || ''
  });

  const change = e => setForm({...form, [e.target.name]: e.target.value});

  return (
    <div className="card">
      <h3>{form.id ? 'Edit Transaction' : 'Add Transaction'}</h3>
      <div className="form-row">
        <input name="description" placeholder="Description" value={form.description} onChange={change} />
        <input name="amount" placeholder="Amount" value={form.amount} onChange={change} />
      </div>
      <div className="form-row">
        <select name="category" value={form.category} onChange={change}>
          <option value="">Auto-categorize</option>
          {api.categories.map(c=> <option key={c} value={c}>{c}</option>)}
        </select>
        <input name="date" type="datetime-local" value={form.date ? new Date(form.date).toISOString().slice(0,16) : ''} onChange={change} />
      </div>
      <div className="form-row">
        <button onClick={()=> onSave(form)}>Save</button>
        <button onClick={onCancel}>Cancel</button>
      </div>
    </div>
  );
}
