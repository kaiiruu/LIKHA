const CH=n=>String.fromCharCode(0x1700+n);
const BC={k:3,g:4,ng:5,t:6,d:7,n:8,p:9,b:10,m:11,y:12,r:13,l:14,w:15,s:16,h:17};
export function bay(str){
  const s=str.toLowerCase().replace(/c/g,'k').replace(/e/g,'i').replace(/o/g,'u').replace(/[^a-z ]/g,'');
  const p=[];let i=0;
  while(i<s.length){
    if(s[i]===' '){p.push({g:' ',s:' '});i++;continue}
    let c='';
    if(s.startsWith('ng',i)){c='ng';i+=2}else if(BC[s[i]]){c=s[i];i++}
    let v='';if('aiu'.includes(s[i]||'-')){v=s[i];i++}
    if(!c&&!v){i++;continue}
    let g;
    if(!c)g=CH({a:0,i:1,u:2}[v]);
    else if(!v)g=CH(BC[c])+CH(20);
    else g=CH(BC[c])+(v==='i'?CH(18):v==='u'?CH(19):'');
    p.push({g,s:c+v});
  }
  return {g:p.map(x=>x.g).join(''),p:p.filter(x=>x.g!==' ')};
}
