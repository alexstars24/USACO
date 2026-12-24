// Chapters, lessons and tasks have stable keys, independent of the selected language.
export const stages=[
 '阶段 0 · 竞赛基础|Stage 0 · Competition foundations',
 '阶段 1 · Bronze → Silver|Stage 1 · Bronze → Silver',
 '阶段 2 · 转向 C++|Stage 2 · Switching to C++',
 '阶段 3 · Silver → Gold|Stage 3 · Silver → Gold'
];
export const stageOf=ch=>ch===0?0:ch<=10?1:ch<=12?2:3;
export const chapters=[
  '竞赛基础|Competition foundations', '模拟|Simulation','完全搜索|Complete search',
  '计数与数据结构|Counting and data structures','排序与贪心|Sorting and greedy choices',
  '数学推理|Mathematical reasoning','字符串与序列|Strings and sequences','网格与几何|Grids and geometry',
  '构造与验证|Construction','算法优化|Making a solution faster','独立练习与 Bronze 模拟|Bronze practice and mocks',
  '第一个 C++ 程序|Your first C++ program','用 C++ 解题|Solving problems in C++',
  '区间求和与批量更新|Range sums and updates','排序和双指针|Sorting and two pointers',
  '二分查找|Binary search','图与网格搜索|Searching graphs and grids','树与环|Trees and cycles',
  '事件与优先队列|Events and priority queues',
  '二进制与位运算|Binary numbers and bit operations','独立练习与 Silver 模拟|Silver practice and mocks'
].map((name,id)=>({id,name,stage:stageOf(id)}));
export const lessons=[], tasks=[];
export const L=(id,title,pages,quiz,task='')=>{
  const ch=Number(id.split('.')[0]);
  if(lessons.some(l=>l.id===id||task&&l.task===task))throw Error('Duplicate lesson or exercise link: '+id+' '+task);
  lessons.push({id,ch,title,pages,quiz,task,lang:ch>=11?'cpp':'py'});
};
export const S=(title,body,figure=null,after='',pattern=null)=>({title,body,figure,after,pattern});
export const K=(code,note='')=>({code,note});
export const Q=(ask,options,correct,explain)=>({ask,options,correct,explain});
export const W=(heading,rows)=>({type:'walk',heading,rows});
export const T=(heading,rows)=>({type:'table',heading,rows});
export const C=(code,input,output)=>({type:'code',code,input,output});
export const P=(id,title,statement,io,cases,hints,explain,solution,extra={})=>{
  if(tasks.some(t=>t.id===id))throw Error('Duplicate task: '+id);
  tasks.push({id,title,statement,io,cases:cases.map(([i,o])=>[String(i),String(o)]),hints,explain,solution,lang:'py',division:'Bronze',...extra});
};
export const sourceURL=id=>`https://usaco.org/index.php?page=viewproblem2&cpid=${id}`;
export const byLesson=id=>lessons.find(l=>l.id===id);
export const byTask=id=>tasks.find(t=>t.id===id);
export const lessonOf=id=>lessons.find(l=>l.task===id);
