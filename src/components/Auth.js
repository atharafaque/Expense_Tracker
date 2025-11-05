import React, {useState} from 'react';
import api from '../utils/api';

export default function Auth({onAuth}){
  const [mode, setMode] = useState('login');
  const [form,setForm] = useState({name:'',email:'',password:''});
  const [err,setErr] = useState('');

  const handleChange = e => setForm({...form,[e.target.name]: e.target.value});

  const submit = e => {
    e.preventDefault();
    setErr('');
    try{
      if(mode==='register'){
        api.register(form);
      } else {
        api.login(form);
      }
      onAuth();
    } catch(err){
      setErr(err.message);
    }
  };

  return (
    <div className="auth card">
      <h2>{mode==='login' ? 'Login' : 'Register'}</h2>
      {err && <div style={{color:'red'}}>{err}</div>}
      <form onSubmit={submit}>
        {mode==='register' && <div className="form-row"><input name="name" placeholder="Your name" value={form.name} onChange={handleChange} required/></div>}
        <div className="form-row"><input name="email" placeholder="Email" value={form.email} onChange={handleChange} required/></div>
        <div className="form-row"><input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required/></div>
        <div className="form-row">
          <button type="submit">{mode==='login' ? 'Login' : 'Create account'}</button>
          <button type="button" onClick={()=>setMode(mode==='login' ? 'register' : 'login')}>
            {mode==='login' ? 'Create account' : 'Back to login'}
          </button>
        </div>
      </form>
    </div>
  );
}
