const assert=require("node:assert/strict");
global.qrcode=require("./vendor/qrcode.js");
require("./vendor/qrcode_UTF8.js");
const scan=require("./vendor/jsQR.js");
require("./qr-core.js");
for(const t of ["https://klab8.github.io/","和歌山🍊","WIFI:T:WPA;S:Test;P:example;;","mailto:test@example.org","tel:1234","BEGIN:VCARD\r\nVERSION:3.0\r\nFN:鈴木\r\nEND:VCARD","x".repeat(381)]){
 const {m,n}=QRCore.encode(t),w=(n+8)*7,pixels=new Uint8ClampedArray(w*w*4).fill(255);
 for(let y=0;y<w;y++)for(let x=0;x<w;x++)if(m[Math.floor(y/7)-4]?.[Math.floor(x/7)-4])pixels.fill(0,(y*w+x)*4,(y*w+x)*4+3);
 assert.equal(scan(pixels,w,w)?.data,t);
}
assert.throws(()=>QRCore.encode("x".repeat(382)));
console.log("PASS: 7 independent image roundtrips and overflow");
