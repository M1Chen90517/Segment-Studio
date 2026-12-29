const assert = require('node:assert/strict');
const {convert, digits, hex, source} = require('./segment.js');
const lit = ['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'];
const bits = n => n.toString(2).padStart(8,'0');
for (const anode of [false,true]) for (const reverse of [false,true]) {
  for (let mask=0;mask<256;mask++) {
    const byte = convert(mask,anode,reverse);
    let expected = [...bits(mask)];
    if (reverse) expected.reverse();
    if (anode) expected = expected.map(x=>x==='0'?'1':'0');
    assert.equal(bits(byte),expected.join(''));
    assert.equal(convert(byte,anode,reverse),mask);
  }
  const codes = source(anode,reverse).match(/0x[0-9A-F]{2}/g);
  assert.equal(codes.length,10);
  lit.forEach((segments,i)=>{
    const mask = [...segments].reduce((sum,c)=>sum + 2**'abcdefg'.indexOf(c),0);
    assert.equal(digits[i],mask);
    assert.equal(codes[i],hex(convert(mask,anode,reverse)));
  });
}
for (const x of [-1,256,NaN,2.5]) assert.throws(()=>convert(x),RangeError);
assert.equal(hex(convert(digits[3])), '0x4F');
assert.equal(hex(convert(digits[3],true)), '0xB0');
console.log('PASS | 1024 wiring cases, 40 table entries, range checks');
