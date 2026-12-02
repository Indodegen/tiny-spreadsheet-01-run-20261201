import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const D={e:'#DIV/0!'},V={e:'#VALUE!'},G={e:'#REF!'},M={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},Y={e:'#CIRC!'};
const e=v=>v&&typeof v=='object'&&typeof v.e=='string',F=x=>isFinite(x)?x:U,EM=Date.UTC(1899,11,30);
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(s){const t=[];let m;R.lastIndex=0;while(R.lastIndex<s.length&&(m=R.exec(s)))t.push(m);let i=0;
const o=v=>t[i]?.[5]==v,bn=(n,ps)=>()=>{let a=n();while(t[i]&&ps.includes(t[i][5]))a=[4,t[i++][5],a,n()];return a};
const pr=()=>{const x=t[i++];if(x[1])return[0,+x[1]];if(x[2])return[0,x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const[p,q=p]=x[3].replaceAll('$','').split(':').map(at);return p==q?[1,p[0],p[1]]:[2,[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]]}
if(x[4]){const w=x[4].toUpperCase();if(o('(')){const a=[];for(i++;!o(')');o(',')&&i++)a.push(cp());i++;return[3,w,a]}return w=='TRUE'?[0,true]:w=='FALSE'?[0,false]:[7,w]}
const y=cp();i++;return y};
const un=()=>(o('-')||o('+')?[5,t[i++][5],un()]:pr());
const pc=()=>{let a=un();for(;o('%');i++)a=[6,a];return a};
const cp=bn(bn(bn(bn(bn(pc,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return cp()}
function W(s){const C=new Map();
for(const l of s.split('\n')){if(!l)continue;const[f,g]=l.split('\t'),[c,r]=at(f),x={c,r,f};
if(g[0]=='=')x.a=P(g.slice(1));else x.v=g[0]=="'"?g.slice(1):g=='TRUE'?true:g=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(g)?+g:g;C.set(r*32+c,x)}
const fs=[...C.values()].filter(x=>x.a);
const nm=(n,o)=>{if(n[0]==1){const x=C.get(n[2]*32+n[1]);if(x&&x.a)o.add(x)}
else if(n[0]==2){const q=n[1];for(const x of fs)if(x.c>=q[0]&&x.c<=q[2]&&x.r>=q[1]&&x.r<=q[3])o.add(x)}
else if(n[0]==4){nm(n[2],o);nm(n[3],o)}else if(n[0]==5)nm(n[2],o);else if(n[0]==6)nm(n[1],o);else if(n[0]==3)for(const a of n[2])nm(a,o)};
for(const f of fs){const o=new Set();nm(f.a,o);f.d=[...o]}
for(const f of fs){const sn=new Set(),st=[...f.d];while(st.length){const w=st.pop();if(w==f){f.y=1;break}if(sn.has(w))continue;sn.add(w);st.push(...w.d)}}
const gt=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(x.y)return Y;if(x.v==null)x.v=ev(x.a)??0;return x.v};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v=='number')return v;if(v==null)return 0;if(e(v))return v;if(typeof v=='boolean')return v?1:0;const m=NT.exec(v);return m?(m[2]?+m[1]/100:+m[1]):V};
const S=v=>typeof v=='string'?v:v==null?'':e(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v==0?'0':''+Number(v.toPrecision(15));
const B=v=>{if(typeof v=='boolean')return v;if(e(v))return v;if(v==null)return false;if(typeof v=='number')return v!=0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:V};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const ord=(a,b)=>{if(a==null||b==null){if(a==b)return 0;if(a==null)a=typeof b=='number'?0:typeof b=='string'?'':false;else b=typeof a=='number'?0:typeof a=='string'?'':false}
const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){const u=a.toLowerCase(),w=b.toLowerCase();return u<w?-1:u>w?1:0}return a<b?-1:a>b?1:0};
const rc=n=>n[0]==2?n[1]:n[0]==1?[n[1],n[2],n[1],n[2]]:null;
const al=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(gt(c,r));return o};
const ns=a=>{const o=[];for(const n of a){const q=rc(n);if(q)for(const v of al(q)){if(e(v))return v;if(typeof v=='number')o.push(v)}else{const v=N(ev(n));if(e(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||e(x)||e(v)||rk(x)!=rk(v))continue;const o=ord(x,v);
if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const T=n=>{const v=N(ev(n));return e(v)?v:Math.trunc(v)};
const su=x=>x.reduce((s,y)=>s+y,0);
const ex=(a,h)=>{const x=ns(a);if(e(x))return x;let m=x.length?x[0]:0;for(const y of x)if(h?y>m:y<m)m=y;return m};
const sd=(a,l)=>{if(a.length<1||a.length>2)return V;const t=S(ev(a[0]));if(e(t))return t;const n=a.length==2?T(a[1]):1;if(e(n))return n;if(n<0)return V;return l?t.slice(0,n):n==0?'':t.slice(-n)};
const pt=(a,k)=>{if(a.length!=1)return V;let n=N(ev(a[0]));if(e(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U;const q=new Date(EM+n*864e5);return[q.getUTCFullYear(),q.getUTCMonth()+1,q.getUTCDate()][k]};
const H={SUM:a=>{const x=ns(a);return e(x)?x:F(su(x))},AVERAGE:a=>{const x=ns(a);if(e(x))return x;return x.length?F(su(x)/x.length):D},MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of al(q))if(typeof v=='number')n++;continue}const v=ev(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&!e(N(v))))n++}return n},
IF:a=>{if(a.length<2||a.length>3)return V;const c=B(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return V;const v=ev(a[0]);if(e(v))return v;if(v==null)return A;const q=rc(a[1]);if(!q)return V;const c=T(a[2]);if(e(c))return c;
const p=a.length==4?B(ev(a[3])):true;if(e(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return G;const k=lk(v,al([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return A;return gt(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return V;const q=rc(a[0]);if(!q)return V;let r=T(a[1]);if(e(r))return r;let c=1;
if(a.length==3){c=T(a[2]);if(e(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return G;return gt(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)return V;const v=ev(a[0]);if(e(v))return v;if(v==null)return A;const q=rc(a[1]);if(!q)return V;let t=1;
if(a.length==3){t=T(a[2]);if(e(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return A;const k=lk(v,al(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?al(q):[ev(x)]){const t=S(v);if(e(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(a.length!=1)return V;const t=S(ev(a[0]));return e(t)?t:t.length},
DATE:a=>{if(a.length!=3)return V;const p=[];for(const x of a){const v=T(x);if(e(v))return v;p.push(v)}const[y,m,d]=p;if(y<1900||y>9999)return U;
const s=(Date.UTC(y,m-1,d)-EM)/864e5;if(s<61||s>2958465)return U;return s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function Bi(o,a,b){if(o=='&'){const s=S(a);if(e(s))return s;const t=S(b);return e(t)?t:s+t}
if('=<><><=>='.includes(o)){if(e(a))return a;if(e(b))return b;const x=ord(a,b);
return o=='='?x==0:o=='<>'?x!=0:o=='<'?x<0:o=='>'?x>0:o=='<='?x<=0:x>=0}
const x=N(a);if(e(x))return x;const y=N(b);if(e(y))return y;
if(o=='+')return F(x+y);if(o=='-')return F(x-y);if(o=='*')return F(x*y);if(o=='/')return y==0?D:F(x/y);
if(x==0&&y==0)return U;if(x==0&&y<0)return D;const p=x**y;return p!=p?U:F(p)}
function ev(n){const[k,a,b,c]=n;if(k==0)return a;if(k==1)return gt(a,b);if(k==2)return V;if(k==7)return M;
if(k==5){const v=ev(b);if(a=='+')return v;const x=N(v);return e(x)?x:x==0?0:-x}
if(k==6){const x=N(ev(a));return e(x)?x:x/100}if(k==3)return H[a]?H[a](b):M;return Bi(a,ev(b),ev(c))}
const fm=v=>typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):e(v)?v.e:v==null?'0':String(v==0?0:v);
return fs.map(x=>x.f+'\t'+fm(gt(x.c,x.r))+'\n').join('')}
for(const id of b(I).sort()){const z=O+'/'+id;a(z,{recursive:true});d(z+'/values.txt',W(c(I+'/'+id+'/workbook.txt','utf8')))}
