// Run Clang and the linked program in this worker. No source or input is uploaded.
const root=new URL('../vendor/cpp/',self.location.href);
importScripts(new URL('shared.js',root).href);
let canvas,ctx2d;
let compiler,compiled;
const encoder=new TextEncoder();
const decoder=new TextDecoder();
async function readFile(name){
  const response=await fetch(new URL(name+'.gz',root));
  if(!response.ok)throw Error('Failed to load '+name);
  const data=new Uint8Array(await response.arrayBuffer());
  if(data[0]!==0x1f||data[1]!==0x8b)return data.buffer;
  return new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}
async function tools(){
  const modules=Object.create(null);
  const libraries=readFile('sysroot.tar');
  const binaries=['clang','lld','memfs'].map(async name=>{
    modules[name]=await WebAssembly.compile(await readFile(name));
  });
  const [headers]=await Promise.all([libraries,...binaries]);
  return {compileStreaming:async name=>modules[name],readBuffer:async()=>headers};
}
function standardHeaders(source){
  const common='algorithm array bitset cctype climits cmath cstdint cstdio cstdlib cstring deque functional iomanip iostream limits map numeric queue set sstream stack string tuple unordered_map unordered_set utility vector';
  return source.replace(/^\s*#\s*include\s*[<"]bits\/stdc\+\+\.h[>"]/gm,(line,at)=>{
    const n=source.slice(0,at+line.length).split('\n').length;
    return common.split(' ').map(h=>`#include <${h}>`).join('\n')+`\n#line ${n+1} "main.cpp"`;
  });
}
function decode(bytes){return decoder.decode(Uint8Array.from(bytes,x=>x.charCodeAt(0)))}
function bytes(s){return Array.from(encoder.encode(s),x=>String.fromCharCode(x)).join('')}
self.onmessage=async({data:{source,inputs}})=>{
  try{
    const options=await (compiler??=tools());
    let out='',err='';
    const api=new API({...options,hostWrite:(text,fd)=>{
      if(fd===1)out+=text;
      if(fd===2)err+=text;
      if(out.length+err.length>2097152)throw Error('Output limit: 2097152 characters');
    }});
    api.hostLog=()=>{};
    api.clangCommonArgs=api.clangCommonArgs.filter(x=>x!=='-fcolor-diagnostics');
    api.clangCommonArgs.push('-std=c++17','-Wreturn-type');
    await api.ready;
    if(compiled?.source!==source){
      self.postMessage({type:'compiling'});
      try{
        await api.compile({input:'main.cpp',contents:encoder.encode(standardHeaders(source)),obj:'main.o'});
        await api.link('main.o','main.wasm');
        const module=await WebAssembly.compile(api.memfs.getFileContents('main.wasm'));
        compiled={source,module};
      }catch(ex){
        const message=decode(err||out).replace(/\u001b\[[\d;]*m/g,'').trim()||ex.message;
        const line=Number(message.match(/main\.cpp:(\d+)/)?.[1]);
        self.postMessage({type:'result',results:inputs.map(()=>({error:'CompileError',message:message.slice(0,3600),line}))});return;
      }
    }
    self.postMessage({type:'ready'});
    const results=[];
    for(const input of inputs){
      out=err='';
      api.memfs.setStdinStr(bytes(input+'\n'));
      try{
        await api.run(compiled.module,'main.wasm');
        results.push({out:decode(out),err:decode(err)});
      }catch(ex){results.push({error:'RuntimeError',message:decode(err)||ex.message})}
    }
    self.postMessage({type:'result',results});
  }catch(ex){compiler=null;self.postMessage({type:'failure',error:String(ex)})}
};
