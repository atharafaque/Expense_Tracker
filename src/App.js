import React, { useState, useEffect } from 'react';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import Transactions from './components/Transactions';
import api from './utils/api';

export default function App(){
  const [user, setUser] = useState(api.getCurrentUser());
  const [view, setView] = useState('dashboard');

  useEffect(()=> {
    setUser(api.getCurrentUser());
  },[]);

  const handleLogout = () => {
    api.logout();
    setUser(null);
    setView('login');
  };

  if(!user) return <Auth onAuth={() => setUser(api.getCurrentUser())} />;

  return (
    <div className="app">
      <header className="app-header">
        <h1>Smart Expense Tracker</h1>
        <div>
          <button onClick={()=>setView('dashboard')}>Dashboard</button>
          <button onClick={()=>setView('transactions')}>Transactions</button>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>
      <main>
        {view === 'dashboard' && <Dashboard />}
        {view === 'transactions' && <Transactions />}
      </main>
    </div>
  );
}
