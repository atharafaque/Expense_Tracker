// Simple localStorage-based mock API for demo purposes.
import { v4 as uuidv4 } from 'uuid';

const LS_USERS = 'set_users_v1';
const LS_SESS = 'set_session_v1';
const LS_TX = 'set_tx_v1';

const defaultCategories = ['Food','Bills','Travel','Shopping','Entertainment','Other'];

function read(key){ return JSON.parse(localStorage.getItem(key) || 'null'); }
function write(key,val){ localStorage.setItem(key, JSON.stringify(val)); }

const api = {
  register: ({name,email,password}) => {
    let users = read(LS_USERS) || [];
    if(users.find(u=>u.email===email)) throw new Error('User exists');
    const user = { id: uuidv4(), name, email, password };
    users.push(user);
    write(LS_USERS, users);
    write(LS_SESS, { userId:user.id });
    return user;
  },
  login: ({email,password}) => {
    const users = read(LS_USERS) || [];
    const user = users.find(u=>u.email===email && u.password===password);
    if(!user) throw new Error('Invalid credentials');
    write(LS_SESS, { userId: user.id });
    return user;
  },
  logout: ()=> localStorage.removeItem(LS_SESS),
  getCurrentUser: ()=> {
    const sess = read(LS_SESS);
    if(!sess) return null;
    const users = read(LS_USERS) || [];
    return users.find(u=>u.id === sess.userId) || null;
  },
  getTransactions: () => {
    const tx = read(LS_TX) || [];
    return tx;
  },
  saveTransaction: (t) => {
    let tx = read(LS_TX) || [];
    if(!t.id){
      t.id = uuidv4();
      tx.push(t);
    } else {
      tx = tx.map(x=> x.id===t.id ? {...x, ...t} : x);
    }
    write(LS_TX, tx);
    return t;
  },
  deleteTransaction: (id) => {
    let tx = read(LS_TX) || [];
    tx = tx.filter(t=>t.id!==id);
    write(LS_TX, tx);
  },
  categories: defaultCategories,
  autoCategorize: (desc, amount) => {
    const d = desc.toLowerCase();
    if(/grocery|supermarket|mart|vegetable/.test(d)) return 'Food';
    if(/uber|ola|taxi|flight|bus|train|cab/.test(d)) return 'Travel';
    if(/rent|electric|water|bill|bills/.test(d)) return 'Bills';
    if(/amazon|flipkart|shopping|store|mall/.test(d)) return 'Shopping';
    if(/movie|netflix|spotify|entertainment|concert/.test(d)) return 'Entertainment';
    if(amount > 5000) return 'Other';
    return 'Other';
  }
};

export default api;
