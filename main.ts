import fs from'node:fs';
const DV=Symbol('#DIV/0!'),VL=Symbol('#VALUE!'),RF=Symbol('#REF!'),NM=Symbol('#NAME?'),NA=Symbol('#N/A'),NU=Symbol('#NUM!'),CI=Symbol('#CIRC!');
const isE=v=>typeof v=='symbol',EP=-2209161600000;
const RC=/^\$?([A-Z])\$?([1-9][0-9]{0,2})$/,RX=/ *(?:([0-9]+(?:\.[0-9]+)?)|"((?:""|[^"])*)"|([A-Za-z_$][A-Za-z0-9_.$]*)|(<>|<=|>=|[^\s]))/y;
let M,V,F,T,P,R;
function Y(v){if(isE(v))throw v;return v}
function Q(x){return T[P][0]==4&&T[P][1]==x}
function tk(f){let t=[],m;RX.lastIndex=0;while(m=RX.exec(f)){if(m[1]!=null)t.push([0,+m[1]]);else if(m[2]!=null)t.push([1,m[2].replace(/""/g,'"')]);else if(m[3]!=null){let w=m[3],q=RC.exec(w);t.push(q?[2,[+q[2],q[1].charCodeAt(0)-64]]:[3,w])}else t.push([4,m[4]])}t.push([5]);return t}
function pr(o){return!o?0:o=='^'?5:o=='*'||o=='/'?4:o=='+'||o=='-'?3:o=='&'?2:o[0]=='='||o[0]=='<'||o[0]=='>'?1:0}
function ex(m){let l=sg();while(Q('%')){P++;l=[3,'%',l]}while(pr(T[P][1])>=m){let o=T[P++][1],r=ex(pr(o)+1);l=[4,o,l,r]}return l}
function sg(){return Q('+')||Q('-')?[3,T[P++][1],sg()]:pm()}
function pm(){let t=T[P++];if(t[0]<2)return[0,t[1]];if(t[1]=='('){let n=ex(1);P++;return n}if(t[0]==3){if(Q('(')){let nm=t[1].toUpperCase();P++;let a=[];if(!Q(')')){a.push(ex(1));while(Q(',')){P++;a.push(ex(1))}}P++;return[5,nm,a]}let u=t[1].toUpperCase();return u=='TRUE'?[0,true]:u=='FALSE'?[0,false]:[1]}let r=t[1][0],c=t[1][1];if(Q(':')){P++;let u=T[P++][1];let n=[2,r<u[0]?r:u[0],c<u[1]?c:u[1],r>u[0]?r:u[0],c>u[1]?c:u[1],1];R.push(n);return n}let n=[2,r,c,r,c,0];R.push(n);return n}
function pf(f){T=tk(f);P=0;R=[];return[ex(1),R]}
function num(v){if(isE(v))return v;if(typeof v!='string')return v==null?0:typeof v=='number'?v:v?1:0;let s=v.trim();if(!/^[+-]?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)(?:[eE][+-]?[0-9]+)?%?$/.test(s))return VL;let p=s.endsWith('%');return(p?s.slice(0,-1):s)/(p?100:1)}
function txt(v){return typeof v=='string'?v:v==null?'':typeof v=='number'?(v==0?'0':''+(+v.toPrecision(15))):typeof v=='boolean'?(v?'TRUE':'FALSE'):v}
function bl(v){if(isE(v))return v;if(typeof v=='boolean')return v;if(v==null)return false;if(typeof v=='number')return v!=0;let l=v.toLowerCase();return({true:true,false:false})[l]??VL}
function it(v){return Math.trunc(Y(num(v)))}
function df(v){return typeof v=='number'?0:typeof v=='string'?'':false}
function cmp(a,b){if(a==null)a=df(b);else if(b==null)b=df(a);let x=typeof a,y=typeof b;if(x!=y)return(x[0]=='b'?2:x[0]=='n'?0:1)-(y[0]=='b'?2:y[0]=='n'?0:1);if(x=='string'){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
function rd(r,c){let k=(r-1)*26+c;if(k in V)return V[k];let m=M[k];if(m==null)return null;if(!Array.isArray(m))return m;let v=ev(m[0]);V[k]=v;return v}
function un(n){let v=ev(n[2]);if(n[1]=='+')return v;v=Y(num(v));return n[1]=='-'?-v||0:v/100}
function bn(n){let o=n[1],r;if(o=='&'){let a=Y(txt(ev(n[2]))),b=Y(txt(ev(n[3])));return a+b}if(pr(o)==1){let a=Y(ev(n[2])),b=Y(ev(n[3])),c=cmp(a,b);return o=='='?!c:o=='<>'?!!c:o=='<'?c<0:o=='>'?c>0:o=='<='?c!=1:c!=-1}let a=Y(num(ev(n[2]))),b=Y(num(ev(n[3])));if(o=='/'&&b==0)return DV;if(o=='^'&&a==0)return b==0?NU:b<0?DV:0;return isFinite(r=o=='+'?a+b:o=='-'?a-b:o=='*'?a*b:o=='/'?a/b:a**b)?r:NU}
function rc(g,f){for(let r=g[1];r<=g[3];r++)for(let c=g[2];c<=g[4];c++)f(rd(r,c))}
function fo(a,f,s){for(let g of a){if(g[0]==2)rc(g,f);else f(s?s(ev(g)):ev(g))}}
function ag(nm,a){let c=0,t=0,x=0;fo(a,v=>{Y(v);if(typeof v=='number'){c++;t+=v;x=c==1?v:Math[nm[1]=='I'?'min':'max'](x,v)}},num);return nm[0]=='M'?c?x:0:!isFinite(t)?NU:nm[0]=='A'?c?t/c:DV:t}
function cn(a){let n=0;for(let g of a){if(g[0]==2)rc(g,v=>{if(typeof v=='number')n++});else{let v=ev(g);if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'&&typeof num(v)=='number')n++}}return n}
function cc(a){let s='';fo(a,v=>{v=Y(txt(v));s+=v});return s}
function lk(k,g,ty,one){let w=one?1:g[4]-g[2]+1,f=0,t=g[1],l=g[2];for(let i=0;i<w*(g[3]-t+1);i++){let v=rd(t+(i/w|0),l+i%w);if(v==null||isE(v)||typeof v!=typeof k)continue;let c=cmp(v,k);if(!ty){if(!c)return i+1;continue}if(ty*c>0)break;f=i+1}return f}
function ky(a){let k=Y(ev(a[0]));if(k==null)throw NA;if(a[1][0]!=2)throw VL;return[k,a[1]]}
function cl(n){let nm=n[1],a=n[2],L=a.length;
if(nm=='SUM'||nm=='AVERAGE'||nm=='MIN'||nm=='MAX')return ag(nm,a);
if(nm=='COUNT')return cn(a);
if(nm=='CONCAT')return cc(a);
if(nm=='IF'){if(L<2||L>3)return VL;let c=Y(bl(ev(a[0])));return c?ev(a[1]):L>2?ev(a[2]):false}
if(nm=='VLOOKUP'){if(L<3||L>4)return VL;let[k,t]=ky(a);let co=it(ev(a[2]));let ap=L>3?Y(bl(ev(a[3]))):1;if(co<1)return VL;if(co>t[4]-t[2]+1)return RF;let p=lk(k,t,ap?1:0,1);return p?rd(t[1]+p-1,t[2]+co-1):NA}
if(nm=='INDEX'){if(L<2||L>3)return VL;let t=a[0];if(t[0]!=2)return VL;let ix=it(ev(a[1]));let r,co;if(L>2){r=ix;co=it(ev(a[2]))}else if(t[3]==t[1]&&t[4]>t[2]){r=1;co=ix}else{r=ix;co=1}if(r<1||co<1)return VL;if(r>t[3]-t[1]+1||co>t[4]-t[2]+1)return RF;return rd(t[1]+r-1,t[2]+co-1)}
if(nm=='MATCH'){if(L<2||L>3)return VL;let[k,t]=ky(a);let ty=L>2?Math.sign(it(ev(a[2]))):1;if(t[3]>t[1]&&t[4]>t[2])return NA;let p=lk(k,t,ty);return p?p:NA}
if(nm=='LEFT'||nm=='RIGHT'||nm=='LEN'){if(L<1||L>2||nm=='LEN'&&L!=1)return VL;let s=Y(txt(ev(a[0])));if(nm=='LEN')return s.length;let m=L>1?it(ev(a[1])):1;if(m<0)return VL;if(!m)return'';if(m>=s.length)return s;return nm=='LEFT'?s.slice(0,m):s.slice(-m)}
if(nm=='DATE'){if(L!=3)return VL;let y=it(ev(a[0])),mo=it(ev(a[1])),d=it(ev(a[2]));if(!(1900<=y&&y<=9999))return NU;let s=(Date.UTC(y,mo-1,d)-EP)/864e5;return s>=61&&s<=2958465?s:NU}
if(nm=='YEAR'||nm=='MONTH'||nm=='DAY'){if(L!=1)return VL;let v=Y(num(ev(a[0]))),s=Math.floor(v);if(!(61<=s&&s<=2958465))return NU;let dt=new Date(EP+s*864e5);return nm[0]=='Y'?dt.getUTCFullYear():nm[0]=='M'?dt.getUTCMonth()+1:dt.getUTCDate()}
return NM}
const H=[n=>n[1],()=>NM,n=>n[5]?VL:rd(n[1],n[2]),un,bn,cl];
function ev(n){try{return H[n[0]](n)}catch(e){if(isE(e))return e;throw e}}
function fm(v){return typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):v==null?'0':v.description}
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(let id of fs.readdirSync(I)){
M={};F=[];V={};
let ls=fs.readFileSync(`${I}/${id}/workbook.txt`,'utf8').split('\n');ls.at(-1)==''&&ls.pop();
for(let ln of ls){let t=ln.indexOf('\t'),rf=ln.slice(0,t),ct=ln.slice(t+1),c=rf.charCodeAt(0)-64,r=+rf.slice(1),k=(r-1)*26+c;
if(ct[0]=='='){let p;try{p=pf(ct.slice(1))}catch(e){p=[[0,VL],[]]}M[k]=p;F.push([k,rf,r,c])}
else M[k]=ct[0]=="'"?ct.slice(1):ct=='TRUE'||ct=='FALSE'?ct=='TRUE':/^-?[0-9]+(?:\.[0-9]+)?$/.test(ct)?+ct:ct}
let out=F.map(()=>[]);
F.forEach((f,i)=>{for(let n of M[f[0]][1])for(let j=0;j<F.length;j++){let h=F[j];if(h[2]>=n[1]&&h[2]<=n[3]&&h[3]>=n[2]&&h[3]<=n[4])out[i].push(j)}})
F.forEach((f,s)=>{let sn=new Set(),st=[...out[s]];while(st.length){let x=st.pop();if(x==s){V[f[0]]=CI;break}if(!sn.has(x)){sn.add(x);st.push(...out[x])}}});
let o='';for(let f of F)o+=f[1]+'\t'+fm(rd(f[2],f[3]))+'\n';
fs.mkdirSync(`${O}/${id}`,{recursive:true});fs.writeFileSync(`${O}/${id}/values.txt`,o);
}
