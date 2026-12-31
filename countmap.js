'use strict';
function frame(t,mode){
  if(!Number.isSafeInteger(t)||t<0||!['ok','offset','reverse','short'].includes(mode))throw RangeError('需要有效拍号和查表方式');
  const target=9-t%10;
  const index=mode==='short'?t%9:(t%10+Number(mode==='offset'))%10;
  return {target,index,actual:mode==='reverse'?index:9-index};
}
function firstMismatch(mode){
  for(let t=0;t<10;t++){
    const r=frame(t,mode);
    if(r.target!==r.actual)return t;
  }
  return -1;
}
if(typeof module!=='undefined')module.exports={frame,firstMismatch};
