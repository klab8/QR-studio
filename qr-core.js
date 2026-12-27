const ALIGN=[[],[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90]];
globalThis.QRCore={
 encode(text){
  if(new TextEncoder().encode(text).length>381) throw Error("入力が長すぎます（最大381 UTF-8バイト）。");
  const code=qrcode(0,'H');
  code.addData(text,'Byte');
  code.make();
  const n=code.getModuleCount(),v=(n-17)/4;
  const m=Array.from({length:n},(_,r)=>Array.from({length:n},(_,c)=>Number(code.isDark(r,c))));
  const kind=m.map((row,r)=>row.map((_,c)=>{
   if((r<7&&c<7)||(r<7&&c>=n-7)||(r>=n-7&&c<7))return 'finder';
   if(r===6||c===6||(r<=8&&c<=8)||(r<=8&&c>=n-8)||(c<=8&&r>=n-8)||(v>=7&&((r<6&&c>=n-11)||(c<6&&r>=n-11))))return 'fixed';
   return 'data';
  }));
  for(const y of ALIGN[v])for(const x of ALIGN[v]){
   if((x===6&&y===6)||(x===n-7&&y===6)||(x===6&&y===n-7))continue;
   for(let r=y-2;r<=y+2;r++)for(let c=x-2;c<=x+2;c++)kind[r][c]='fixed';
  }
  return {m,n,v,kind};
 }
};
