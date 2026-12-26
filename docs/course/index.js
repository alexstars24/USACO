import './foundations.js';
import './bronze-a.js';
import './bronze-b.js';
import './bronze-c.js';
import './exercises.js';
import './official.js';
import './mixed.js';
import {papers as bronzePapers} from './exams.js';
import './syntax.js';
import './bridge.js';
import './silver-ranges.js';
import './silver-order.js';
import './silver-search.js';
import './silver-graphs.js';
import './silver-trees.js';
import './silver-events.js';
import './silver-bits.js';
import './silver-practice.js';
import './silver-library.js';
export * from './model.js';
export * from './library.js';
export {diagnosticSections} from './diagnostic.js';
export {scoring} from './scoring.js';
import {december} from './silver-dec24.js';
import {first} from './silver-first26.js';
import './cases.js';
import './reflection.js';
import './extra-bronze.js';
import './extra-silver.js';
export const papers = [...bronzePapers,december,first];

// Start with short statements. Interleave older and newer material without
// disclosing the technique. The picker and "Next unseen problem" use this order.
import {tasks} from './model.js';
const sequence=[
  1083,1059,1228,1299,1277,1107,1301,1108,1084,1397,
  1276,1085,1131,1203,1371,1204,1492,1347,1275,1491,
  1515,1300,1443,1541,1587,1155,1445,1323,1588,1324
];
export const extraProblems=division=>{
  const pool=tasks.filter(m=>m.mixed&&m.division===division);
  return division==='Bronze'?pool.sort((a,b)=>sequence.indexOf(a.official)-sequence.indexOf(b.official)):pool;
};
