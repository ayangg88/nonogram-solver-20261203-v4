import {readFileSync, readdirSync, writeFileSync, mkdirSync} from 'node:fs';
const U=0,F=1,E=2;
function m(line, clue, p, out){
const L=line.length,k=clue.length,S=L+1;
const fP=new Float64Array(L+1), eP=new Float64Array(L+1);
fP[0]=1; eP[0]=1;
for(let i=0;i<L;i++){fP[i+1]=fP[i]*p[i]; eP[i+1]=eP[i]*(1-p[i]);}
const fw=new Float64Array((k+1)*S), bw=new Float64Array((k+1)*S);
for(let i=0;i<=L;i++) fw[i]=eP[i];
for(let j=1;j<=k;j++){const n=clue[j-1],b=j*S,v=(j-1)*S; fw[b]=0;
for(let i=1;i<=L;i++){
let q=fw[b+i-1]*(1-p[i-1]);
const s=i-n;
if(s>=0){
const blockW=fP[i]/fP[s];
if(j===1){ q+=eP[s]*blockW; }
else if(s>=1){ q+=fw[v+s-1]*(1-p[s-1])*blockW; }
}
fw[b+i]=q;
}
}
const tot=fw[k*S+L];
if(tot<=0) return false;
for(let i=0;i<=L;i++) bw[k*S+i]=eP[L]/eP[i];
for(let j=0;j<k;j++) bw[j*S+L]=0;
for(let j=k-1;j>=0;j--){const n=clue[j],b=j*S,x=(j+1)*S;
for(let i=L-1;i>=0;i--){
let q=bw[b+i+1]*(1-p[i]);
const e=i+n;
if(e<=L){
const blockW=fP[e]/fP[i];
if(j===k-1){ q+=blockW*(eP[L]/eP[e]); }
else if(e<L){ q+=blockW*(1-p[e])*bw[x+e+1]; }
}
bw[b+i]=q;
}
}
for(let c=0;c<L;c++){
let f=0;
for(let j=0;j<k;j++){const n=clue[j];
for(let s=Math.max(0,c-n+1); s<=c && s+n<=L; s++){
const e=s+n;
const blockW=fP[e]/fP[s];
let left;
if(j===0) left=eP[s];
else if(s>=1) left=fw[j*S+s-1]*(1-p[s-1]);
else continue;
if(left===0) continue;
let right;
if(j===k-1) right=eP[L]/eP[e];
else if(e<L) right=(1-p[e])*bw[(j+1)*S+e+1];
else continue;
if(right===0) continue;
f+=left*blockW*right;
}
}
out[c]=f/tot;
}
return true;
}
function z(W,H,R,C){
const over=()=> (LS+LM)>G.per || (G.used+LS+LM)>G.glob;
const N=W*H;
let LS=0;
let LM=0;
const S0=Math.max(W,H)+1;
let KMAX=0; for(const c of [...R,...C]) if(c.length>KMAX)KMAX=c.length;
const fw=new Uint8Array((KMAX+1)*S0), bw=new Uint8Array((KMAX+1)*S0);
const eP=new Int32Array(Math.max(W,H)+1), fP=new Int32Array(Math.max(W,H)+1);
const fm=new Int32Array(Math.max(W,H)+1);
const rO=new Int8Array(W), cB=new Int8Array(H), cO=new Int8Array(H);
const ru=new Int32Array(H), cu=new Int32Array(W);
const Lo=new Int32Array(N).fill(-1);
const Ro=new Array(N).fill(null);
let Cx=null;
const g=new Int8Array(N);
const Tr=[];
const Lv=[];
const Lc=[];
let Cl=0;
let Dc=0, Bt=0, Cf=0;
const BI=40, RF=0.15, MC=2000;
function K(){ return LS+LM; }
function sl(l,cl,o){const L=l.length,k=cl.length;for(let i=0;i<L;i++){eP[i+1]=eP[i]+(l[i]===E?1:0);fP[i+1]=fP[i]+(l[i]===F?1:0);}for(let i=0;i<=L;i++)fw[i]=fP[i]===0?1:0;for(let j=1;j<=k;j++)fw[j*S0]=0;for(let j=1;j<=k;j++){const n=cl[j-1],b=j*S0,v=(j-1)*S0;for(let i=1;i<=L;i++){let q=0;if(l[i-1]!==F&&fw[b+i-1])q=1;else{const s=i-n;if(s>=0&&eP[i]-eP[s]===0){if(j===1){if(fw[s])q=1;}else if(s>=1&&l[s-1]!==F&&fw[v+s-1])q=1;}}fw[b+i]=q;}}if(!fw[k*S0+L])return false;for(let i=0;i<=L;i++)bw[k*S0+i]=fP[L]-fP[i]===0?1:0;for(let j=0;j<k;j++)bw[j*S0+L]=0;for(let j=k-1;j>=0;j--){const n=cl[j],b=j*S0,x=(j+1)*S0;for(let i=L-1;i>=0;i--){let q=0;if(l[i]!==F&&bw[b+i+1])q=1;else{const e=i+n;if(e<=L&&eP[e]-eP[i]===0){if(j===k-1){if(bw[k*S0+e])q=1;}else if(e<L&&l[e]!==F&&bw[x+e+1])q=1;}}bw[b+i]=q;}}for(let i=0;i<=L;i++)fm[i]=0;for(let j=0;j<k;j++){const n=cl[j];for(let s=0;s+n<=L;s++){if(eP[s+n]-eP[s]!==0)continue;let lf;if(j===0)lf=fw[s]===1;else lf=s>=1&&l[s-1]!==F&&fw[j*S0+s-1]===1;if(!lf)continue;const e=s+n;let rt;if(j===k-1)rt=bw[k*S0+e]===1;else rt=e<L&&l[e]!==F&&bw[(j+1)*S0+e+1]===1;if(!rt)continue;fm[s]++;fm[e]--;}}let run=0;for(let c=0;c<L;c++){run+=fm[c];const kn=l[c];if(kn!==U){o[c]=kn;continue;}const f=run>0;let e=false;for(let j=0;j<=k;j++){if(fw[j*S0+c]&&bw[j*S0+c+1]){e=true;break;}}if(!f&&!e)return false;o[c]=f&&e?U:f?F:E;}return true;}
function cm(l,cl){let b=0,run=0;for(let i=0;i<l.length;i++){if(l[i]===F)run++;else if(run>0){if(b>=cl.length||cl[b]!==run)return false;b++;run=0;}}if(run>0){if(b>=cl.length||cl[b]!==run)return false;b++;}return b===cl.length;}
function vf(gg){for(let y=0;y<H;y++)if(!cm(gg.subarray(y*W,(y+1)*W),R[y]))return false;for(let x=0;x<W;x++){for(let y=0;y<H;y++)cB[y]=gg[y*W+x];if(!cm(cB,C[x]))return false;}return true;}
function A(gg,isRow,idx,out){out.length=0;if(isRow){const b=idx*W;for(let x=0;x<W;x++)if(gg[b+x]!==U)out.push(b+x);}else{for(let y=0;y<H;y++)if(gg[y*W+idx]!==U)out.push(y*W+idx);}return out;}
const _la=[];
function T(c){ Tr.push(c); }
function B(mark){ while(Tr.length>mark){ const c=Tr.pop(); g[c]=U; Lo[c]=-1; Ro[c]=null; } }
function pr(gg,rd,cd,curLv){
let un=0;
for(let y=0;y<H;y++){let n=0;for(let x=0;x<W;x++)if(gg[y*W+x]===U)n++;ru[y]=n;un+=n;
if(n===0&&!cm(gg.subarray(y*W,(y+1)*W),R[y])){Cx={t:A(gg,true,y,_la).map(c=>({cell:c,val:gg[c]}))};return 'c';}}
for(let x=0;x<W;x++){let n=0;for(let y=0;y<H;y++)if(gg[y*W+x]===U)n++;cu[x]=n;
if(n===0){for(let y=0;y<H;y++)cB[y]=gg[y*W+x];if(!cm(cB,C[x])){Cx={t:A(gg,false,x,_la).map(c=>({cell:c,val:gg[c]}))};return 'c';}}}
if(un===0)return vf(gg)?'s':'c';
const rq=[],cq=[];
for(let y=0;y<H;y++)if(rd[y])rq.push(y);
for(let x=0;x<W;x++)if(cd[x])cq.push(x);
let rh=0,ch=0;
while(rh<rq.length||ch<cq.length){
while(rh<rq.length){
const y=rq[rh++];rd[y]=0;if(ru[y]===0)continue;
const l=gg.subarray(y*W,(y+1)*W);
if(++LS>3000000||over())return 'b';
const rsn=A(gg,true,y,[]);
if(!sl(l,R[y],rO)){Cx={t:rsn.map(c=>({cell:c,val:gg[c]}))};return 'c';}
for(let x=0;x<W;x++){const nv=rO[x];
if(nv!==U&&gg[y*W+x]===U){const cell=y*W+x;gg[cell]=nv;Lo[cell]=curLv;Ro[cell]=rsn;T(cell);un--;ru[y]--;cu[x]--;
if(!cd[x]){cd[x]=1;cq.push(x);}
if(cu[x]===0){for(let yy=0;yy<H;yy++)cB[yy]=gg[yy*W+x];if(!cm(cB,C[x])){Cx={t:A(gg,false,x,_la).map(c=>({cell:c,val:gg[c]}))};return 'c';}}}}
if(un===0){if(vf(gg))return 's';Cx={t:[]};for(let yy=0;yy<H;yy++)if(!cm(gg.subarray(yy*W,(yy+1)*W),R[yy])){Cx={t:A(gg,true,yy,_la).map(c=>({cell:c,val:gg[c]}))};break;}return 'c';}
}
while(ch<cq.length){
const x=cq[ch++];cd[x]=0;if(cu[x]===0)continue;
for(let y=0;y<H;y++)cB[y]=gg[y*W+x];
if(++LS>3000000||over())return 'b';
const rsn=A(gg,false,x,[]);
if(!sl(cB,C[x],cO)){Cx={t:rsn.map(c=>({cell:c,val:gg[c]}))};return 'c';}
for(let y=0;y<H;y++){const nv=cO[y];
if(nv!==U&&gg[y*W+x]===U){const cell=y*W+x;gg[cell]=nv;Lo[cell]=curLv;Ro[cell]=rsn;T(cell);un--;cu[x]--;ru[y]--;
if(!rd[y]){rd[y]=1;rq.push(y);}
if(ru[y]===0&&!cm(gg.subarray(y*W,(y+1)*W),R[y])){Cx={t:A(gg,true,y,_la).map(c=>({cell:c,val:gg[c]}))};return 'c';}}}
if(un===0){if(vf(gg))return 's';Cx={t:[]};for(let yy=0;yy<H;yy++)if(!cm(gg.subarray(yy*W,(yy+1)*W),R[yy])){Cx={t:A(gg,true,yy,_la).map(c=>({cell:c,val:gg[c]}))};break;}return 'c';}
}
}
return 'k';
}
function Q(curLv){
const forced=[];
for(const cl of Lc){
let unassigned=-1, nTrue=0, falseLit=false;
for(let i=0;i<cl.t.length;i++){
const lt=cl.t[i];
const v=g[lt.cell];
if(v===U){ if(unassigned<0) unassigned=i; else {unassigned=-2; break;} }
else if(v===lt.val) nTrue++;
else { falseLit=true; break; }
}
if(falseLit) continue;
if(unassigned===-2) continue;
if(unassigned>=0 && nTrue===cl.t.length-1){
const lt=cl.t[unassigned];
const ov= lt.val===F?E:F;
g[lt.cell]=ov; Lo[lt.cell]=curLv; Ro[lt.cell]=cl.t.map(x=>x.cell);
T(lt.cell); forced.push(lt.cell);
} else if(unassigned<0 && nTrue===cl.t.length){
Cx={t:cl.t.slice()};
return 'c';
}
}
return forced;
}
function P(rd,cd,curLv){
for(;;){
const s=pr(g,rd,cd,curLv);
if(s!=='k') return s;
if(over()) return 'b';
const cp=Q(curLv);
if(cp==='c') return 'c';
if(cp.length===0) return 'k';
rd=new Uint8Array(H); cd=new Uint8Array(W);
for(const cell of cp){ rd[(cell/W)|0]=1; cd[cell%W]=1; }
}
}
const Ca=(v,a,b)=>v<a?a:v>b?b:v;
const Sg=x=>1/(1+Math.exp(-Ca(x,-20,20)));
const Lg=x=>Math.log(Ca(x,1e-4,1-1e-4)/(1-Ca(x,1e-4,1-1e-4)));
function R2(){
const lr=new Float64Array(N), lc=new Float64Array(N);
const Pr=new Float64Array(Math.max(W,H)), Mg=new Float64Array(Math.max(W,H));
const Co=new Int8Array(H);
for(let it=0; it<BI; it++){
let maxDelta=0;
for(let y=0;y<H;y++){
const base=y*W;
for(let x=0;x<W;x++){const c=base+x; Pr[x]= g[c]===F?1-1e-4 : g[c]===E?1e-4 : Ca(Sg(lc[c]),1e-4,1-1e-4);}
LM++;
if(!m(g.subarray(base,base+W), R[y], Pr, Mg)) return null;
for(let x=0;x<W;x++){const c=base+x;
if(g[c]!==U) continue;
const nm=Lg(Mg[x])-lc[c];
const d=Math.abs(nm-lr[c]); if(d>maxDelta)maxDelta=d;
lr[c]=0.5*lr[c]+0.5*nm;
}
}
for(let x=0;x<W;x++){
for(let y=0;y<H;y++){const c=y*W+x; Pr[y]= g[c]===F?1-1e-4 : g[c]===E?1e-4 : Ca(Sg(lr[c]),1e-4,1-1e-4); Co[y]=g[c];}
LM++;
if(!m(Co, C[x], Pr, Mg)) return null;
for(let y=0;y<H;y++){const c=y*W+x;
if(g[c]!==U) continue;
const nm=Lg(Mg[y])-lr[c];
const d=Math.abs(nm-lc[c]); if(d>maxDelta)maxDelta=d;
lc[c]=0.5*lc[c]+0.5*nm;
}
}
if(maxDelta<1e-4) break;
if(over()) return null;
}
const Rk=[];
for(let c=0;c<N;c++) if(g[c]===U){const b=Sg(lr[c]+lc[c]); Rk.push([Math.abs(b-0.5), c, b>0.5?F:E]);}
Rk.sort((a,b)=>b[0]-a[0]||a[1]-b[1]);
return Rk;
}
function Y(){
const Sn=new Uint8Array(N);
const q=[];
const Ic=new Map();
let cnt=0;
const add=(cell,val)=>{
if(!Ic.has(cell)){ Ic.set(cell,val); q.push({cell,val}); if(Lo[cell]===Cl) cnt++; }
};
for(const lt of Cx.t) add(lt.cell,lt.val);
let idx=Tr.length-1;
while(cnt>1){
let pick=-1;
while(idx>=0){ const c=Tr[idx--]; if(Ic.has(c)&&Lo[c]===Cl){ pick=c; break; } }
if(pick<0) break;
const rsn=Ro[pick];
Ic.delete(pick);
for(let i=0;i<q.length;i++) if(q[i].cell===pick){ q.splice(i,1); break; }
cnt--;
if(rsn){
for(const rc of rsn){
if(rc===pick) continue;
if(!Ic.has(rc)) add(rc, g[rc]);
}
}
}
let u=null, b=0;
for(const lt of q){
if(Lo[lt.cell]===Cl) u=lt;
else if(Lo[lt.cell]>b) b=Lo[lt.cell];
}
return {q, u, b};
}
function V(){
let st=P(new Uint8Array(H).fill(1),new Uint8Array(W).fill(1),0);
if(st==='s') return 'solved';
if(st==='c') return 'contradiction';
if(st==='b') return 'budget';
let Rk=null, Ri=0, Rf=false;
let Cc=-1;
function hc(){
Cf++;
const res=Y(), q=res.q;
if(Lc.length>=MC){ Lc.sort((a,b)=>a.t.length-b.t.length); Lc.length=Math.floor(MC/2); }
Lc.push({t:q});
if(!res.u) return 0;
const b=res.b;
while(Lv.length>b) B(Lv.pop().mark);
Cl=b;
const u=res.u, ov=u.val===F?E:F;
g[u.cell]=ov; Lo[u.cell]=b; Ro[u.cell]=q.map(x=>x.cell);
T(u.cell); Bt++; Cc=u.cell; Ri=0; Rf=false;
return 1;
}
for(;;){
if(Cc>=0){
const cell=Cc; Cc=-1;
const rd=new Uint8Array(H), cd=new Uint8Array(W);
rd[(cell/W)|0]=1; cd[cell%W]=1;
const s=P(rd,cd,Cl);
if(s==='s') return 'solved';
if(s==='b') return 'budget';
if(s==='k') continue;
if(!hc()) return 'contradiction';
continue;
}
if(!Rk || Ri>=Rk.length){
Rk=R2();
Ri=0;
if(!Rk){
Cx=null;
const s=P(new Uint8Array(H).fill(1),new Uint8Array(W).fill(1),Cl);
if(s==='c'&&Cx){
if(!hc()) return 'contradiction';
continue;
}
Rk=[[0, g.findIndex(v=>v===U), F]]; Ri=0;
}
}
while(Ri<Rk.length && g[Rk[Ri][1]]!==U) Ri++;
if(Ri>=Rk.length){ Rk=null; Rf=false; continue; }
if(Rk[Ri][0]<RF && !Rf){
Rf=true;
Rk=R2(); Ri=0;
if(!Rk){ Rk=null; Rf=false; continue; }
while(Ri<Rk.length && g[Rk[Ri][1]]!==U) Ri++;
if(Ri>=Rk.length){ Rk=null; Rf=false; continue; }
}
const [conf, cell, val]=Rk[Ri++];
Rf=false;
Dc++;
const mark=Tr.length;
Cl=Lv.length+1;
g[cell]=val; Lo[cell]=Cl; Ro[cell]=null; T(cell);
Lv.push({cell, val, mark});
Cc=cell;
if(over()) return 'budget';
}
}
const r=V();
return {g, solved:r==='solved', Dc, Bt, Cf, K:K(), lineSolves:LS, bpMarginals:LM};
}
const I=process.env.MAKEFUN_INPUT_DIR||'/input', O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const G={used:0, per:140000, glob:320000};
for(const d of readdirSync(I).sort()){
const t=readFileSync(I+'/'+d+'/puzzle.txt','utf8').trim().split('\n');
const [W2,H2]=t[0].split(/\s+/).map(Number);
const cl=s=>s==='0'?[]:s.split(/\s+/).map(Number);
const p={w:W2,h:H2,r:t.slice(1,1+H2).map(cl),c:t.slice(1+H2).map(cl)};
const res=z(p.w,p.h,p.r,p.c);
G.used+=res.K;
let out='';
for(let y=0;y<H2;y++){for(let x=0;x<W2;x++)out+=res.g[y*W2+x]===F?'#':'.';out+='\n';}
mkdirSync(O+'/'+d,{recursive:true});
writeFileSync(O+'/'+d+'/solution.txt',out);
}
