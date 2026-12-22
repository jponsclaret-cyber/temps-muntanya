import fs from 'fs';
const s=fs.readFileSync(process.argv[2],'utf8');
const tros=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<0)throw new Error('no trobo '+a);return s.slice(i,j)};
// Codi tal com és a la pàgina
const codi=tros('const MODELS=[','/* zona | s')+tros('const mitj=','const EST=')+tros('function tipus(','/* Sortida i posta')
 +'\nreturn {agrega,resum,IDS}';
const {agrega,resum,IDS}=new Function('allaus',codi)(()=>null);
const ST=[["ZB",2451],["Z3",2229],["Z1",2262],["ZC",2413],["Z2",2537],["DG",1971],["Z6",2226],["ZE",2288],["VS",2245],["Z7",2519],["ZD",2478],["Z9",2145],["Z5",2398]];
const O={};
for(let i=0;i<13;i++)for(const x of JSON.parse(fs.readFileSync(`obs_${i}.json`)))
  if(['50','53','56'].includes(x.codi_variable)){const k=x.codi_estacio+x.data_lectura.slice(0,16);O[k]=Math.max(O[k]||0,x.valor_lectura*3.6)}
const iso=t=>new Date(t).toISOString().slice(0,16);
for(const L of [1,3])for(const [nom,a,b] of [['tot','2026-09-21','2026-12-20'],['segona meitat (no usada per ajustar)','2026-11-06','2026-12-20']]){
  const M=[[0,0,0],[0,0,0]];let mx=0,n=0,v50=0;
  for(const [c,e] of ST){
    const P=JSON.parse(fs.readFileSync(`prev_${c}.json`)),t0=Date.parse(P.time[0]+'Z');
    for(let t=Date.parse(a);t<=Date.parse(b);t+=864e5){
      const off=t<Date.parse('2026-10-25')?2:1,h0=t+(9-off)*36e5,o=[];
      for(let k=0;k<18;k++){const v=O[c+iso(h0+k*18e5)];if(v!=null)o.push(v)}
      if(o.length<16)continue;
      const h={},i0=(h0-t0)/36e5-9-24*L;
      for(const id of IDS)for(const v of ['temperature_2m','wind_gusts_10m','precipitation']){
        const A=P[`${v}_previous_day${L}_${id}`];h[v+'_'+id]=[...Array(168)].map((_,i)=>A?.[i0+i]??null)}
      const B=agrega(h,e),r=resum(B,L);if(!r||r.g==null)continue;
      const real=Math.max(...o),l=r.g>60?2:r.g>40?1:0;M[real>60?1:0][l]++;n++;
      if(l==0){mx=Math.max(mx,real);if(real>50)v50++}
    }
  }
  console.log(`${L} dia/es abans, ${nom}: ${n} casos. Ràfega real >60: verd ${M[1][0]}, precaució ${M[1][1]}, vermell ${M[1][2]}. Real <=60: verd ${M[0][0]}, precaució ${M[0][1]}, vermell ${M[0][2]}. Dies en verd: màxim real ${mx.toFixed(0)}, per sobre de 50: ${v50}`);
}
