import{mkdirSync as mk,readdirSync as rd,readFileSync as rf,writeFileSync as wf}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const e1={e:'#VALUE!'},e2={e:'#DIV/0!'},e3={e:'#REF!'},e4={e:'#NAME?'},e5={e:'#N/A'},e6={e:'#NUM!'},e7={e:'#CIRC!'},J=v=>v&&v.e,U=x=>isFinite(x)?x:e6;
const TK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
function P(s){const t=[...s.matchAll(TK)];let i=0;const op=v=>t[i]?.[5]==v,bin=(n,o)=>()=>{let a=n();while(o.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a},prim=()=>{const x=t[i++];if(x[1]||x[2])return['l',x[1]?+x[1]:x[2].slice(1,-1).replaceAll('""','"')];if(x[3]){const a=x[3].replaceAll('$','').split(':'),p=a[0],q=a[1]||p;return['g',{c1:p.charCodeAt(0)-64,r1:+p.slice(1),c2:q.charCodeAt(0)-64,r2:+q.slice(1)},!a[1]]}if(x[4]){const w=x[4].toUpperCase();if(op('(')){i++;const a=[];while(!op(')')){a.push(cmp());if(!op(','))break;i++}i++;return['f',w,a]}return w=='TRUE'?['l',true]:w=='FALSE'?['l',false]:['name',w]}if(x[5]=='('){const e=cmp();i++;return e}},un=()=>{let a=op('-')||op('+')?['n',t[i++][5],un()]:prim();while(op('%')){i++;a=['p',0,a]}return a},cmp=bin(bin(bin(bin(bin(un,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return cmp()}
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v=='number')return v;if(v==null)return 0;if(J(v))return v;if(typeof v=='boolean')return v?1:0;const m=NR.exec(v);return m?m[2]?+m[1]/100:+m[1]:e1};
const T=v=>typeof v=='string'?v:v==null?'':J(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:J(v)?v:v==null?false:typeof v=='number'?v!=0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?false:e1;
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const R=(a,b)=>{if(a==null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b==null)b=typeof a=='number'?0:typeof a=='string'?'':false;const x=K(a),y=K(b);if(x==1&&y==1){a=a.toLowerCase();b=b.toLowerCase()}return x-y||(a<b?-1:a>b?1:0)};
function W(t){const C=new Map(),refs=[];for(const l of t.split('\n')){if(!l)continue;const[r,s]=l.split('\t'),c=r.charCodeAt(0)-64,n=+r.slice(1),x={};if(s[0]=='='){x.a=P(s.slice(1));refs.push([r,c,n])}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:+s==s&&s!=''?+s:s;C.set(n*32+c,x)}const fs=[...C.values()].filter(x=>x.a),D=new Map();
for(const f of fs){const d=new Set();(function w(n){if(n[0]=='g'){const q=n[1];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++){const g=C.get(r*32+c);if(g&&g.a)d.add(g)}}else if(n[0]=='b'){w(n[2]);w(n[3])}else if(n[0]=='n'||n[0]=='p')w(n[2]);else if(n[0]=='f')n[2].forEach(w)})(f.a);D.set(f,d)}
const Y=new Set();
for(const f of fs){const sn=new Set([f]),st=[...D.get(f)];while(st.length){const w=st.pop();if(w==f){Y.add(f);break}if(!sn.has(w)){sn.add(w);for(const u of D.get(w))st.push(u)}}}
const G=(c,r)=>{const x=C.get(r*32+c);return!x?null:!x.a?x.v:Y.has(x)?e7:x.v===undefined?x.v=V(x.a)??0:x.v};
const Q=n=>n[0]=='g'?n[1]:null,A=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(G(c,r));return o};
const AR=(a,l,h)=>a.length<l||a.length>h;
const GG=(a,f)=>{const o=[],add=v=>{if(J(v))return 1;if(typeof v=='number')o.push(v)};for(const n of a){const q=Q(n);if(q){for(const v of A(q))if(add(v))return v}else{const v=N(V(n));if(add(v))return v}}return f(o)};
const SM=x=>U(x.reduce((a,b)=>a+b,0));
const XX=(a,h)=>GG(a,x=>x.reduce((m,v)=>h?v>m?v:m:v<m?v:m,x.length?x[0]:0));
const L=(v,l,t)=>{let f=-1;const w=K(v);for(let k=0;k<l.length;k++){const x=l[k];if(x==null||J(x)||K(x)!=w)continue;const o=R(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const H=v=>J(v)?v:Math.trunc(v);
function DS(a,l){if(AR(a,1,2))return e1;const t=T(V(a[0]));if(J(t))return t;const n=a.length==2?H(N(V(a[1]))):1;if(J(n))return n;if(n<0)return e1;return l?t.slice(0,n):n==0?'':t.slice(-n)}
function PT(a,k){if(AR(a,1,1))return e1;let n=N(V(a[0]));if(J(n))return n;n=Math.floor(n);if(n<61||n>2958465)return e6;const d=new Date((n-25569)*864e5);return k==0?d.getUTCFullYear():k==1?d.getUTCMonth()+1:d.getUTCDate()}
const Z={
SUM:a=>GG(a,SM),
AVERAGE:a=>GG(a,x=>x.length?U(SM(x)/x.length):e2),
MIN:a=>XX(a,0),MAX:a=>XX(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=Q(x);if(q){for(const v of A(q))if(typeof v=='number')n++;continue}const v=V(x);if(v!=null&&!J(v)&&(typeof v!='string'||!J(N(v))))n++}return n},
IF:a=>{if(AR(a,2,3))return e1;const c=B(V(a[0]));if(J(c))return c;return c?V(a[1]):a.length==3?V(a[2]):false},
VLOOKUP:a=>{if(AR(a,3,4))return e1;const v=V(a[0]);if(J(v))return v;if(v==null)return e5;const q=Q(a[1]);if(!q)return e1;const c=H(N(V(a[2])));if(J(c))return c;const p=a.length==4?B(V(a[3])):true;if(J(p))return p;if(c<1)return e1;if(c>q.c2-q.c1+1)return e3;const k=L(v,A({...q,c2:q.c1}),p?1:0);return k<0?e5:G(q.c1+c-1,q.r1+k)},
INDEX:a=>{if(AR(a,2,3))return e1;const q=Q(a[0]);if(!q)return e1;let r=H(N(V(a[1])));if(J(r))return r;let c=1;if(a.length==3){c=H(N(V(a[2])));if(J(c))return c}else if(q.r1==q.r2&&q.c2>q.c1){c=r;r=1}if(r<1||c<1)return e1;if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return e3;return G(q.c1+c-1,q.r1+r-1)},
MATCH:a=>{if(AR(a,2,3))return e1;const v=V(a[0]);if(J(v))return v;if(v==null)return e5;const q=Q(a[1]);if(!q)return e1;let t=1;if(a.length==3){t=H(N(V(a[2])));if(J(t))return t;t=Math.sign(t)}if(q.r1!=q.r2&&q.c1!=q.c2)return e5;const k=L(v,A(q),t);return k<0?e5:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=Q(x);for(const v of q?A(q):[V(x)]){const t=T(v);if(J(t))return t;s+=t}}return s},
LEFT:a=>DS(a,1),RIGHT:a=>DS(a,0),
LEN:a=>{if(AR(a,1,1))return e1;const t=T(V(a[0]));return J(t)?t:t.length},
DATE:a=>{if(AR(a,3,3))return e1;const p=a.map(x=>H(N(V(x))));const v=p.find(J);if(v)return v;const[y,m,d]=p;if(y<1900||y>9999)return e6;const s=Date.UTC(y,m-1,d)/864e5+25569;return s>=61&&s<=2958465?s:e6},
YEAR:a=>PT(a,0),MONTH:a=>PT(a,1),DAY:a=>PT(a,2)};
function V(n){switch(n[0]){case'l':return n[1];case'g':return n[2]?G(n[1].c1,n[1].r1):e1;case'name':return e4;case'n':{const v=V(n[2]),x=N(v);return n[1]=='+'?v:J(x)?x:-x}case'p':{const x=N(V(n[2]));return J(x)?x:x/100}case'f':return Z[n[1]]?Z[n[1]](n[2]):e4;default:return bi(n[1],V(n[2]),V(n[3]))}}
function bi(op,a,b){if(op=='&'){a=T(a);if(J(a))return a;b=T(b);return J(b)?b:a+b}if('=<>'.includes(op[0])){if(J(a))return a;if(J(b))return b;const o=R(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0}a=N(a);if(J(a))return a;b=N(b);if(J(b))return b;if(op!='^')return{'+':U(a+b),'-':U(a-b),'*':U(a*b),'/':b==0?e2:U(a/b)}[op];if(a==0&&b==0)return e6;if(a==0&&b<0)return e2;const p=Math.pow(a,b);return p!=p?e6:U(p)}
const F=v=>J(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+v;
return refs.map(([s,c,n])=>s+'\t'+F(G(c,n))+'\n').join('')}
for(const id of rd(I)){const d=O+'/'+id,t=rf(I+'/'+id+'/workbook.txt','utf8');mk(d,{recursive:true});let o='';try{o=W(t)}catch{}wf(d+'/values.txt',o)}
