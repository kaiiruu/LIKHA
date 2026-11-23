export const ST=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}};
export const SV=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
