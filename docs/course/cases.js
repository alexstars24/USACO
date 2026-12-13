// Extra local cases with predictable answers. Keep the small examples at the
// front so a failed check usually has a short, hand-checkable counterexample.
import {byTask} from './model.js';
function add(id,input,output){
  const list=byTask(id).cases;
  if(!list.some(([data])=>data===input))list.push([input,String(output)]);
}
const repeat=(value,n,sep=' ')=>Array(n).fill(value).join(sep);
const sequence=(n,f,sep=' ')=>Array.from({length:n},(_,i)=>f(i)).join(sep);

add('tiles','1000000000000',4000000);
add('rainfall',`3000 3\n${repeat(1000000,3000)}\n1 3000\n2999 3000\n1 1`,'3000000000\n2000000\n1000000');
// For n ones, summing segment lengths gives n(n+1)(n+2)/6.
add('total',`12000\n${repeat(1,12000)}`,12000*12001*12002/6);
add('college',`3000\n${sequence(3000,i=>1000000-i)}`,`${997001*3000} 997001`);
add('cheese',`1000 1000\n${sequence(1000,i=>`999 ${i} 0`,'\n')}`,repeat(0,999,'\n')+'\n1');
// In each row, four chains of length 8 can each be covered by four stars.
add('stars',`1\n32 4 0\n${repeat('G'.repeat(32),32,'\n')}`,512);
// Every x occurs before the last two copies of every y.
add('moos',`3000\n${sequence(3000,i=>i%1000+1)}`,1000*999);
add('checkups',`400\n${repeat(1,400)}\n${repeat(1,400)}`,repeat(0,400,'\n')+'\n80200');
add('typing',`1 0\n4096\n${'OM'.repeat(2048)}`,'YES');
add('hunt',`15 500\n${repeat('13 5 7',500,'\n')}`,'500 4096');

// Distinct IDs, each 1 modulo 7; their total exceeds a signed 32-bit integer.
add('sevens',`3500\n${sequence(3500,i=>1000000-7*i,'\n')}`,3500);
add('types',`8000 2\n${sequence(8000,i=>i%2+1)}`,8000);
add('score-band',`4 3\n1000000000 0 1000000000 1000000000\n0 1000000000\n1 999999999\n0 0`,'3000000000\n0\n0');
add('sensors','2 2\n1000000000 0',1000000000);
add('connect','10000 0',9999);
add('icy',`120\n${repeat('#'.repeat(120),120,'\n')}`,'14400 480');
add('branches',`2001\n${sequence(2000,i=>`${i+1} ${i+2}`,'\n')}`,1);
add('subsets',`16 8\n${repeat(1,16)}`,12870);
// With identical labels all n positions match for each of n(n+1)/2 reversals.
add('silver-checkups',`2000\n${repeat(1,2000)}\n${repeat(1,2000)}`,4002000000);
add('line-queries',`4
1 200000000000000000 599999999999999999
2 0 599999999999999999
1 200000000000000000 600000000000000000
2 300000000000000000 600000000000000000`,'0\n200000000000000000\n300000000000000000\n200000000000000000');
// Equation 1 fixes the values (in billions) to 0, 1, -2, 3, -4.
add('reactor',`1\n5 5\n${repeat(-1000000000,5)}\n${repeat(1000000000,5)}
1 1 0
1 2 1000000000
2 3 -1000000000
3 4 1000000000
4 5 -1000000000`,2);
add('window-sum',`1\n1002 3\n${'0'.repeat(1000)}`,'0 668');

// Mixed practice: input limits that separate a working idea from a small-case one.
add('liars',`1000\n${repeat('L 0',500,'\n')}\n${repeat('G 1000000000',500,'\n')}`,500);
add('productive',`5000 5000\n${repeat(20,5000)}\n${repeat(10,5000)}\n${repeat('5000 9\n1 10',2500,'\n')}`,repeat('YES\nNO',2500,'\n'));
add('mex',`6000\n${repeat(0,6000)}`,'6000\n'+sequence(6000,i=>i,'\n'));
add('stamp-grid',`1\n\n20\n${repeat('*'.repeat(20),20,'\n')}\n10\n${repeat('*'.repeat(10),10,'\n')}`,'YES');
// A single H with m >= 2 Gs on either side gives m² + 2(m−1) photos.
add('lonely',`100001\n${'G'.repeat(50000)}H${'G'.repeat(50000)}`,2500099998);
