export function calculate({tasks, rate, hardware, setup, monthly, years, reserve}) {
  const number=(x,name)=>{if(typeof x!=='number'||!Number.isFinite(x)||x<0||x>1e12)throw new RangeError(name);return x};
  [rate,hardware,setup,monthly,years,reserve].forEach((x,i)=>number(x,['rate','hardware','setup','monthly','years','reserve'][i]));
  if(years>30||reserve>100||!Array.isArray(tasks)||!tasks.length)throw new RangeError('range');
  const rows=tasks.map(({id,low,mode,high})=>{[low,mode,high].forEach(x=>number(x,'days'));if(low>mode||mode>high)throw new RangeError('low <= mode <= high');return {id,low,mode,high,expected:(low+4*mode+high)/6}});
  const sum=k=>rows.reduce((s,r)=>s+r[k],0);
  const effort={low:sum('low'),mode:sum('mode'),expected:sum('expected'),high:sum('high')};
  const initial=Object.fromEntries(['low','mode','expected','high'].map(k=>[k,(effort[k]*rate+hardware+setup)*(1+reserve/100)]));
  const recurring=monthly*12*years;
  const tco=Object.fromEntries(Object.keys(initial).map(k=>[k,initial[k]+recurring]));
  const breakdown={labor:effort.expected*rate,hardware,setup,reserve:(effort.expected*rate+hardware+setup)*reserve/100,recurring};
  return {rows,effort,initial,recurring,tco,breakdown,sensitivity:{ratePlus10:(initial.expected+effort.expected*rate*.1*(1+reserve/100)),monthlyPlus10:tco.expected+recurring*.1}};
}
