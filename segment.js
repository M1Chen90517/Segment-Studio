'use strict';
// Logical mask: bit 0 is a, bit 7 is the decimal point. 1 always means lit.
const Segment = (() => {
  const labels = ['a','b','c','d','e','f','g','dp'];
  const digits = [63,6,91,79,102,109,125,7,127,111];
  function convert(mask, anode = false, reversed = false) {
    if (!Number.isInteger(mask) || mask < 0 || mask > 255) throw RangeError('需要一个字节');
    let byte = 0;
    for (let i=0; i<8; i++) {
      if (mask & (1 << i)) byte |= 1 << (reversed ? 7-i : i);
    }
    return anode ? byte ^ 255 : byte;
  }
  const hex = n => '0x' + n.toString(16).toUpperCase().padStart(2, '0');
  function source(anode, reversed) {
    const table = digits.map(d => hex(convert(d,anode,reversed)));
    const pins = reversed ? labels.slice().reverse() : labels;
    return '/* P0.0 .. P0.7 = ' + pins.join(' ') + ' | active ' + (anode?'low':'high') + ' | dp off */\n' +
      'unsigned char code u8Dis0_9[10] = {\n    ' + table.slice(0,5).join(', ') +
      ',\n    ' + table.slice(5).join(', ') + '\n};\n';
  }
  return {labels, digits, convert, hex, source};
})();
if (typeof module !== 'undefined') module.exports = Segment;
