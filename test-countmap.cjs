const assert=require('node:assert/strict');
const {frame,firstMismatch}=require('./countmap');
const {digits}=require('./segment');
const seq=[111,127,7,125,109,102,79,91,6,63];
for(const [mode,pattern] of Object.entries({ok:'9876543210',offset:'8765432109',reverse:'0123456789',short:'987654321'})){
  for(let t=0;t<900;t++){
    const r=frame(t,mode);
    assert.equal(digits[r.target],seq[t%10]);
    assert.equal(r.actual,Number(pattern[t%pattern.length]));
  }
}
assert.deepEqual(['ok','offset','reverse','short'].map(firstMismatch),[-1,0,0,9]);
assert.throws(()=>frame(-1,'ok'));
console.log('PASS 3600 display steps');
