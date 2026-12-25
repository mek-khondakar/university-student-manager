
export const $ = (q, root=document) => root.querySelector(q);
export const $$ = (q, root=document) => [...root.querySelectorAll(q)];
export const id = () => globalThis.crypto?.randomUUID?.() || (Date.now()+'-'+Math.random().toString(36).slice(2));
export const esc = value => String(value??'').replace(/[&<>"']/g, ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
export const load = (key, fallback) => { try { const s=localStorage.getItem(key); return s ? JSON.parse(s) : structuredClone(fallback); } catch { return structuredClone(fallback); } };
export const save = (key, value) => { try {localStorage.setItem(key,JSON.stringify(value));return true;}catch{return false;} };
export const today = () => {const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');};
export const dateLabel = date => date ? new Date(date+'T12:00:00').toLocaleDateString('en',{month:'short',day:'numeric',year:'numeric'}) : 'No date';
export const download = (name, content, type='text/plain') => {const url=URL.createObjectURL(new Blob([content],{type}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
export const money = v => new Intl.NumberFormat('en-BD',{style:'currency',currency:'BDT',maximumFractionDigits:2}).format(v);
export const csvCell = v => {let s=String(v??'');if(/^[=+\-@]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"';};
